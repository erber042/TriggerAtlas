import fs from 'fs';
import path from 'path';
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, quantize, reorder } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';

const OUT_DIR = path.resolve(process.cwd(), 'src/assets/models');
const TMP_DIR = '/tmp';

function computeSmoothNormals(positions, indices) {
  const nVerts = positions.length / 3;
  const normals = new Float32Array(nVerts * 3);
  for (let t = 0; t < indices.length; t += 3) {
    const a = indices[t] * 3;
    const b = indices[t + 1] * 3;
    const c = indices[t + 2] * 3;
    const e1x = positions[b] - positions[a];
    const e1y = positions[b + 1] - positions[a + 1];
    const e1z = positions[b + 2] - positions[a + 2];
    const e2x = positions[c] - positions[a];
    const e2y = positions[c + 1] - positions[a + 1];
    const e2z = positions[c + 2] - positions[a + 2];
    const nx = e1y * e2z - e1z * e2y;
    const ny = e1z * e2x - e1x * e2z;
    const nz = e1x * e2y - e1y * e2x;
    normals[a] += nx;
    normals[a + 1] += ny;
    normals[a + 2] += nz;
    normals[b] += nx;
    normals[b + 1] += ny;
    normals[b + 2] += nz;
    normals[c] += nx;
    normals[c + 1] += ny;
    normals[c + 2] += nz;
  }
  for (let i = 0; i < normals.length; i += 3) {
    const len =
      Math.hypot(normals[i], normals[i + 1], normals[i + 2]) || 1;
    normals[i] /= len;
    normals[i + 1] /= len;
    normals[i + 2] /= len;
  }
  return normals;
}

async function loadPureDanUlrichSkin(io, gender) {
  const binPath = path.join(TMP_DIR, `dan_ulrich_pure_${gender}.bin`);
  if (fs.existsSync(binPath)) {
    const buf = fs.readFileSync(binPath);
    const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
    const nVerts = dv.getUint32(0, true);
    const nIdx = dv.getUint32(4, true);
    const posBytes = nVerts * 3 * 4;
    const positions = new Float32Array(
      buf.buffer.slice(buf.byteOffset + 8, buf.byteOffset + 8 + posBytes),
    );
    const indices = new Uint32Array(
      buf.buffer.slice(
        buf.byteOffset + 8 + posBytes,
        buf.byteOffset + 8 + posBytes + nIdx * 4,
      ),
    );
    return { positions, indices };
  }

  const glbPath = path.join(OUT_DIR, `${gender}-anatomy.glb`);
  const doc = await io.read(glbPath);
  const skinNode = doc
    .getRoot()
    .listNodes()
    .find(
      (n) =>
        n.getMesh() &&
        (n.getName().toLowerCase().includes('skin') ||
          n.getParentNode()?.getName().toLowerCase() === 'skin'),
    );
  if (!skinNode) {
    throw new Error(`Could not find skin mesh inside ${glbPath}`);
  }
  const prim = skinNode.getMesh().listPrimitives()[0];
  const posAcc = prim.getAttribute('POSITION');
  const idxAcc = prim.getIndices();
  const m = skinNode.getWorldMatrix();

  const nVerts = posAcc.getCount();
  const positions = new Float32Array(nVerts * 3);
  const v = [0, 0, 0];
  for (let i = 0; i < nVerts; i++) {
    posAcc.getElement(i, v);
    positions[i * 3] = m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12];
    positions[i * 3 + 1] = m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13];
    positions[i * 3 + 2] = m[2] * v[0] + m[6] * v[1] + m[10] * v[2] + m[14];
  }
  const rawIdx = idxAcc.getArray();
  const indices = new Uint32Array(rawIdx.length);
  for (let i = 0; i < rawIdx.length; i++) indices[i] = rawIdx[i];

  return { positions, indices };
}

async function buildSkinOnlyGlb(io, gender) {
  const { positions, indices } = await loadPureDanUlrichSkin(io, gender);
  const normals = computeSmoothNormals(positions, indices);

  const nVerts = positions.length / 3;
  const compactIndices =
    nVerts <= 65535 ? new Uint16Array(indices) : new Uint32Array(indices);

  let minX = Infinity,
    minY = Infinity,
    minZ = Infinity,
    maxX = -Infinity,
    maxY = -Infinity,
    maxZ = -Infinity;
  for (let i = 0; i < positions.length; i += 3) {
    const x = positions[i];
    const y = positions[i + 1];
    const z = positions[i + 2];
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (z < minZ) minZ = z;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
    if (z > maxZ) maxZ = z;
  }

  const doc = new Document();
  const buf = doc.createBuffer();
  const scene = doc.createScene(`${gender}_skin_scene`);

  const skinGroup = doc.createNode('skin');
  scene.addChild(skinGroup);

  const mat = doc
    .createMaterial(`${gender}_skin_mat`)
    .setBaseColorFactor(
      gender === 'male' ? [0.85, 0.65, 0.55, 1] : [0.89, 0.71, 0.62, 1],
    )
    .setRoughnessFactor(0.48)
    .setMetallicFactor(0.0);

  const prim = doc
    .createPrimitive()
    .setAttribute(
      'POSITION',
      doc.createAccessor().setType('VEC3').setArray(positions).setBuffer(buf),
    )
    .setAttribute(
      'NORMAL',
      doc.createAccessor().setType('VEC3').setArray(normals).setBuffer(buf),
    )
    .setIndices(
      doc
        .createAccessor()
        .setType('SCALAR')
        .setArray(compactIndices)
        .setBuffer(buf),
    )
    .setMaterial(mat);

  const mesh = doc.createMesh('skin_mesh').addPrimitive(prim);
  const node = doc.createNode('skin_surface').setMesh(mesh);
  skinGroup.addChild(node);

  await doc.transform(dedup(), prune());

  const outPath = path.join(OUT_DIR, `${gender}-anatomy.glb`);
  await io.write(outPath, doc);
  const sizeKb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(
    `Wrote standard Float32 ${gender}-anatomy.glb (${sizeKb} KB, ${nVerts} verts, ${indices.length / 3} tris, bbox Y: ${minY.toFixed(3)}..${maxY.toFixed(3)})`,
  );
  return fs.statSync(outPath).size;
}

async function main() {
  await MeshoptDecoder.ready;
  await MeshoptEncoder.ready;
  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({
      'meshopt.decoder': MeshoptDecoder,
      'meshopt.encoder': MeshoptEncoder,
    });

  const mBytes = await buildSkinOnlyGlb(io, 'male');
  const fBytes = await buildSkinOnlyGlb(io, 'female');
  console.log(
    `Total standard Float32 GLB size (male + female): ${((mBytes + fBytes) / 1048576).toFixed(2)} MB`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
