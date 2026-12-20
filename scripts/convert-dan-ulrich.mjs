/**
 * Downloads Dan Ulrich's CC0 realistic male & female STL bodies from Wikimedia Commons
 * (caching raw STLs in /tmp), performs exact float32 vertex welding in typed arrays,
 * decimates 5.42M triangles -> ~76k smooth manifold triangles via MeshoptSimplifier WASM,
 * normalizes orientation (Y-up, facing +Z, feet on y=0, centered X/Z), and outputs
 * clean decimated skin meshes to /tmp/dan_{male,female}_skin.bin plus full anatomical
 * slice diagnostics for exact muscle A-pose fitting and trigger-point calibration.
 */
import fs from 'fs';
import { MeshoptSimplifier } from 'meshoptimizer';

const MODELS = [
  {
    key: 'male',
    title: 'File:Body_male_realistic_by_Dan_Ulrich_(CC0).stl',
    tmpStl: '/tmp/dan_male.stl',
    tmpOut: '/tmp/dan_male_skin.bin',
  },
  {
    key: 'female',
    title: 'File:Body_female_realistic_by_Dan_Ulrich_(CC0).stl',
    tmpStl: '/tmp/dan_female.stl',
    tmpOut: '/tmp/dan_female_skin.bin',
  },
];

async function ensureDownloaded(title, destPath) {
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 100_000_000) {
    console.log(`[cache] Using ${destPath}`);
    return;
  }
  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&format=json`;
  const metaRes = await fetch(apiUrl, {
    headers: { 'User-Agent': 'TriggerAtlas3D-Builder/1.0' },
  });
  const meta = await metaRes.json();
  const page = Object.values(meta.query.pages)[0];
  const fileUrl = page.imageinfo[0].url;
  console.log(`[download] Fetching ${title}...`);
  const res = await fetch(fileUrl, {
    headers: { 'User-Agent': 'TriggerAtlas3D-Builder/1.0' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} downloading ${title}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buf);
  console.log(`[download] Saved ${destPath} (${(buf.byteLength / 1e6).toFixed(1)} MB)`);
}

/**
 * Welds exact float32 vertices from a binary STL using an open-addressing hash table
 * in typed arrays (handles 5.4M tris in ~2-3s using < 300MB RAM).
 */
function loadAndWeldBinaryStl(stlPath) {
  const buf = fs.readFileSync(stlPath);
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const triCount = dv.getUint32(80, true);
  console.log(`  STL triangles: ${triCount.toLocaleString()}`);

  // 8,388,608 hash slots (load factor ~0.32 for 2.7M unique vertices)
  const TABLE_BITS = 23;
  const TABLE_SIZE = 1 << TABLE_BITS;
  const TABLE_MASK = TABLE_SIZE - 1;
  const slots = new Int32Array(TABLE_SIZE);
  slots.fill(-1);

  // Max unique vertices in a closed 5.42M-tri manifold is ~2.75M; allocate 3.2M safely
  const MAX_VERTS = 3_400_000;
  const u32Pos = new Uint32Array(MAX_VERTS * 3);
  const f32Pos = new Float32Array(u32Pos.buffer);
  const indices = new Uint32Array(triCount * 3);

  let vertCount = 0;

  // Read binary STL via Uint32Array view where possible (offset 84, stride 50 bytes)
  // Note: 50 bytes is not 4-byte aligned on odd triangles, so DataView is safe & fast in V8.
  for (let t = 0; t < triCount; t++) {
    let off = 84 + t * 50 + 12; // skip facet normal (12 bytes)
    const idxBase = t * 3;
    for (let v = 0; v < 3; v++) {
      const bx = dv.getUint32(off, true);
      const by = dv.getUint32(off + 4, true);
      const bz = dv.getUint32(off + 8, true);
      off += 12;

      // Fast integer hash combining 3 IEEE-754 float32 bit patterns
      let h = (Math.imul(bx, 0x9e3779b1) ^ Math.imul(by, 0x85ebca77) ^ Math.imul(bz, 0xc2b2ae3d)) >>> 0;
      h ^= h >>> 16;
      let slot = h & TABLE_MASK;

      let found = -1;
      while (true) {
        const cur = slots[slot];
        if (cur === -1) break;
        const p3 = cur * 3;
        if (u32Pos[p3] === bx && u32Pos[p3 + 1] === by && u32Pos[p3 + 2] === bz) {
          found = cur;
          break;
        }
        slot = (slot + 1) & TABLE_MASK;
      }

      if (found === -1) {
        found = vertCount++;
        const p3 = found * 3;
        u32Pos[p3] = bx;
        u32Pos[p3 + 1] = by;
        u32Pos[p3 + 2] = bz;
        slots[slot] = found;
      }
      indices[idxBase + v] = found;
    }
  }

  console.log(`  Welded unique vertices: ${vertCount.toLocaleString()}`);
  return {
    positions: f32Pos.subarray(0, vertCount * 3),
    indices,
    vertCount,
  };
}

function compactMesh(positions, indices) {
  const remap = new Int32Array(positions.length / 3);
  remap.fill(-1);
  let newVertCount = 0;
  for (let i = 0; i < indices.length; i++) {
    const oldIdx = indices[i];
    if (remap[oldIdx] === -1) {
      remap[oldIdx] = newVertCount++;
    }
  }
  const newPos = new Float32Array(newVertCount * 3);
  for (let oldIdx = 0; oldIdx < remap.length; oldIdx++) {
    const ni = remap[oldIdx];
    if (ni !== -1) {
      newPos[ni * 3] = positions[oldIdx * 3];
      newPos[ni * 3 + 1] = positions[oldIdx * 3 + 1];
      newPos[ni * 3 + 2] = positions[oldIdx * 3 + 2];
    }
  }
  const newIdx = new Uint32Array(indices.length);
  for (let i = 0; i < indices.length; i++) {
    newIdx[i] = remap[indices[i]];
  }
  return { positions: newPos, indices: newIdx };
}

/**
 * Converts Dan Ulrich STL coordinates (Z-up) to Three.js standard Y-up,
 * checks feet/toes & face to ensure facing +Z, centers X/Z, places feet on y=0.
 */
function normalizeOrientation(positions) {
  const n = positions.length / 3;
  // Raw STL has Z as vertical height (~1.69m), X as width (~0.88m), Y as depth (~0.29m).
  // Standard Z-up -> Y-up right-handed rotation (-90 deg around X):
  //   newX = oldX
  //   newY = oldZ
  //   newZ = -oldY
  // Let's apply that first, center X/Z, put minY = 0, then check which way toes point!
  let mnX = 1e9, mxX = -1e9, mnY = 1e9, mxY = -1e9, mnZ = 1e9, mxZ = -1e9;
  for (let i = 0; i < n; i++) {
    const ox = positions[i * 3];
    const oy = positions[i * 3 + 1];
    const oz = positions[i * 3 + 2];
    const nx = ox;
    const ny = oz;
    const nz = -oy;
    positions[i * 3] = nx;
    positions[i * 3 + 1] = ny;
    positions[i * 3 + 2] = nz;
    if (nx < mnX) mnX = nx;
    if (nx > mxX) mxX = nx;
    if (ny < mnY) mnY = ny;
    if (ny > mxY) mxY = ny;
    if (nz < mnZ) mnZ = nz;
    if (nz > mxZ) mxZ = nz;
  }

  const cx = (mnX + mxX) / 2;
  const cz = (mnZ + mxZ) / 2;
  for (let i = 0; i < n; i++) {
    positions[i * 3] -= cx;
    positions[i * 3 + 1] -= mnY;
    positions[i * 3 + 2] -= cz;
  }

  // Check feet (y < 0.07): toes protrude strongly forward relative to ankles (y in [0.10, 0.16])
  let footSumZ = 0, footN = 0;
  let ankleSumZ = 0, ankleN = 0;
  for (let i = 0; i < n; i++) {
    const y = positions[i * 3 + 1];
    const z = positions[i * 3 + 2];
    if (y < 0.06) { footSumZ += z; footN++; }
    else if (y > 0.11 && y < 0.18) { ankleSumZ += z; ankleN++; }
  }
  const footMeanZ = footSumZ / Math.max(1, footN);
  const ankleMeanZ = ankleSumZ / Math.max(1, ankleN);
  const facingForward = footMeanZ > ankleMeanZ;
  console.log(`  Facing check: footMeanZ=${footMeanZ.toFixed(4)} vs ankleMeanZ=${ankleMeanZ.toFixed(4)} -> facing +Z? ${facingForward}`);

  if (!facingForward) {
    // Rotate 180 deg around Y so the body faces +Z (preserves handedness!)
    for (let i = 0; i < n; i++) {
      positions[i * 3] = -positions[i * 3];
      positions[i * 3 + 2] = -positions[i * 3 + 2];
    }
  }

  // Re-center Z around trunk/pelvis midpoint (y in 0.80..1.30) so torso stands centered on pedestal
  let trunkMnZ = 1e9, trunkMxZ = -1e9;
  for (let i = 0; i < n; i++) {
    const y = positions[i * 3 + 1];
    const x = Math.abs(positions[i * 3]);
    const z = positions[i * 3 + 2];
    if (y > 0.85 && y < 1.35 && x < 0.16) {
      if (z < trunkMnZ) trunkMnZ = z;
      if (z > trunkMxZ) trunkMxZ = z;
    }
  }
  const trunkCenterZ = (trunkMnZ + trunkMxZ) / 2;
  for (let i = 0; i < n; i++) {
    positions[i * 3 + 2] -= trunkCenterZ;
  }

  // Final bounds
  mnX = 1e9; mxX = -1e9; mnY = 1e9; mxY = -1e9; mnZ = 1e9; mxZ = -1e9;
  for (let i = 0; i < n; i++) {
    const x = positions[i * 3], y = positions[i * 3 + 1], z = positions[i * 3 + 2];
    if (x < mnX) mnX = x; if (x > mxX) mxX = x;
    if (y < mnY) mnY = y; if (y > mxY) mxY = y;
    if (z < mnZ) mnZ = z; if (z > mxZ) mxZ = z;
  }
  console.log(`  Normalized bounds: x[${mnX.toFixed(3)},${mxX.toFixed(3)}] y[${mnY.toFixed(3)},${mxY.toFixed(3)}] z[${mnZ.toFixed(3)},${mxZ.toFixed(3)}]`);
}

function printBodySlices(label, positions) {
  const n = positions.length / 3;
  console.log(`  === ${label} ANATOMICAL SLICES ===`);
  for (const y of [1.62, 1.52, 1.44, 1.38, 1.32, 1.25, 1.15, 1.05, 0.95, 0.85, 0.72, 0.50, 0.25, 0.05]) {
    let mnX = 9, mxX = -9, mnZ = 9, mxZ = -9, cnt = 0;
    let armMnX = 9, armMxX = -9, armMnZ = 9, armMxZ = -9, armCnt = 0;
    let torsoMnZ = 9, torsoMxZ = -9, torsoMxX = 0;
    for (let i = 0; i < n; i++) {
      const x = positions[i * 3], py = positions[i * 3 + 1], z = positions[i * 3 + 2];
      if (Math.abs(py - y) > 0.012) continue;
      cnt++;
      if (x < mnX) mnX = x; if (x > mxX) mxX = x;
      if (z < mnZ) mnZ = z; if (z > mxZ) mxZ = z;
      if (x > 0.18) {
        armCnt++;
        if (x < armMnX) armMnX = x; if (x > armMxX) armMxX = x;
        if (z < armMnZ) armMnZ = z; if (z > armMxZ) armMxZ = z;
      }
      if (Math.abs(x) < 0.16) {
        if (z < torsoMnZ) torsoMnZ = z; if (z > torsoMxZ) torsoMxZ = z;
        if (Math.abs(x) > torsoMxX) torsoMxX = Math.abs(x);
      }
    }
    if (!cnt) continue;
    const armInfo = armCnt > 5
      ? ` L-arm x[${armMnX.toFixed(3)},${armMxX.toFixed(3)}] z[${armMnZ.toFixed(3)},${armMxZ.toFixed(3)}]`
      : '';
    const torsoInfo = torsoMnZ < 5
      ? ` torsoZ[${torsoMnZ.toFixed(3)},${torsoMxZ.toFixed(3)}]`
      : '';
    console.log(`    y=${y.toFixed(2)}: x[${mnX.toFixed(3)},${mxX.toFixed(3)}] z[${mnZ.toFixed(3)},${mxZ.toFixed(3)}]${torsoInfo}${armInfo}`);
  }
}

function saveBinarySkin(outPath, positions, indices) {
  const header = Buffer.alloc(8);
  header.writeUInt32LE(positions.length / 3, 0);
  header.writeUInt32LE(indices.length, 4);
  const posBuf = Buffer.from(positions.buffer, positions.byteOffset, positions.byteLength);
  const idxBuf = Buffer.from(indices.buffer, indices.byteOffset, indices.byteLength);
  fs.writeFileSync(outPath, Buffer.concat([header, posBuf, idxBuf]));
}

async function main() {
  await MeshoptSimplifier.ready;

  for (const m of MODELS) {
    console.log(`\n========== ${m.key.toUpperCase()} ==========`);
    await ensureDownloaded(m.title, m.tmpStl);
    const t0 = Date.now();
    const { positions, indices } = loadAndWeldBinaryStl(m.tmpStl);
    console.log(`  Weld time: ${((Date.now() - t0) / 1000).toFixed(2)}s`);

    const t1 = Date.now();
    const targetTriCount = 76_000;
    const [simpIndices, error] = MeshoptSimplifier.simplify(
      indices,
      positions,
      3,
      targetTriCount * 3,
      0.015,
    );
    console.log(
      `  Simplified to ${(simpIndices.length / 3).toLocaleString()} tris (err=${error.toFixed(5)}) in ${((Date.now() - t1) / 1000).toFixed(2)}s`,
    );

    const compacted = compactMesh(positions, simpIndices);
    console.log(
      `  Compacted: ${(compacted.positions.length / 3).toLocaleString()} verts, ${(compacted.indices.length / 3).toLocaleString()} tris`,
    );

    normalizeOrientation(compacted.positions);
    printBodySlices(m.key.toUpperCase(), compacted.positions);
    saveBinarySkin(m.tmpOut, compacted.positions, compacted.indices);
    console.log(`  Saved intermediate skin to ${m.tmpOut}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
