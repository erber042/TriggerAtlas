import * as THREE from 'three';
import type { BodyGender } from '../data/triggerPoints';

export const MAX_PAIN_ZONES = 6;

export interface ActivePainZoneUniform {
  center: THREE.Vector3;
  normal: THREE.Vector3;
  radius: number;
}

export interface PainZoneUniformHandles {
  uPainZones: { value: THREE.Vector4[] };
  uPainZoneDirs: { value: THREE.Vector3[] };
}

function createEmptyPainZoneUniforms(): PainZoneUniformHandles {
  const zones: THREE.Vector4[] = [];
  const dirs: THREE.Vector3[] = [];
  for (let i = 0; i < MAX_PAIN_ZONES; i++) {
    zones.push(new THREE.Vector4(0, -10, 0, 0.0));
    dirs.push(new THREE.Vector3(0, 0, 1));
  }
  return {
    uPainZones: { value: zones },
    uPainZoneDirs: { value: dirs },
  };
}

/**
 * Updates the shader-projected surface pain-zone uniforms on either
 * the realistic skin material or the The Ark hologram material.
 * Inactive slots use radius = 0.0 (avoiding uniform int loops on mobile GPUs).
 */
export function updateMaterialPainZones(
  material: THREE.Material,
  zones: ActivePainZoneUniform[],
): void {
  const handles = material.userData.painZoneUniforms as
    | PainZoneUniformHandles
    | undefined;
  if (!handles) return;

  const count = Math.min(zones.length, MAX_PAIN_ZONES);
  for (let i = 0; i < MAX_PAIN_ZONES; i++) {
    if (i < count) {
      const z = zones[i];
      handles.uPainZones.value[i].set(
        z.center.x,
        z.center.y,
        z.center.z,
        Math.max(0.012, z.radius),
      );
      handles.uPainZoneDirs.value[i].copy(z.normal).normalize();
    } else {
      handles.uPainZones.value[i].set(0, -10, 0, 0.0);
      handles.uPainZoneDirs.value[i].set(0, 0, 1);
    }
  }
}

const GLSL_NOISE_HELPERS = /* glsl */ `
float taSq(float v) {
  return v * v;
}

float taHash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float taNoise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(taHash(i + vec3(0.0,0.0,0.0)), taHash(i + vec3(1.0,0.0,0.0)), f.x),
        mix(taHash(i + vec3(0.0,1.0,0.0)), taHash(i + vec3(1.0,1.0,0.0)), f.x), f.y),
    mix(mix(taHash(i + vec3(0.0,0.0,1.0)), taHash(i + vec3(1.0,0.0,1.0)), f.x),
        mix(taHash(i + vec3(0.0,1.0,1.0)), taHash(i + vec3(1.0,1.0,1.0)), f.x), f.y),
    f.z
  );
}

float taFbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * taNoise3(p);
    p = p * 2.07 + vec3(13.1, 7.7, 5.3);
    a *= 0.5;
  }
  return v;
}
`;

const GLSL_PAIN_ZONE_EVAL = /* glsl */ `
uniform vec4 uPainZones[${MAX_PAIN_ZONES}];
uniform vec3 uPainZoneDirs[${MAX_PAIN_ZONES}];

float evalSurfacePainZone(vec3 wp, vec3 wn) {
  float mask = 0.0;
  for (int i = 0; i < ${MAX_PAIN_ZONES}; i++) {
    float radius = uPainZones[i].w;
    if (radius > 0.005) {
      vec3 center = uPainZones[i].xyz;
      float d = length(wp - center);
      if (d < radius * 1.45) {
        float normD = d / max(radius * 0.72, 0.01);
        float radial = exp(-normD * normD * 1.15);
        float sideAlign = smoothstep(-0.18, 0.35, dot(wn, uPainZoneDirs[i]));
        mask = max(mask, radial * sideAlign);
      }
    }
  }
  return clamp(mask, 0.0, 1.0);
}
`;

/**
 * Clean, zero-custom-shader PBR fallback skin material used automatically if
 * any mobile WebGL driver fails to compile the custom dermal shader.
 */
export function createFallbackSkinMaterial(
  gender: BodyGender,
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: gender === 'male' ? 0xd9a78b : 0xe3b69d,
    roughness: 0.52,
    metalness: 0.0,
    side: THREE.FrontSide,
  });
}

/**
 * Zero-custom-shader translucent cyan fallback material used automatically if
 * any mobile WebGL driver fails to compile the custom The Ark hologram shader.
 */
export function createFallbackHoloMaterial(): THREE.MeshLambertMaterial {
  return new THREE.MeshLambertMaterial({
    color: 0x1ea8cc,
    emissive: 0x0e7ea3,
    emissiveIntensity: 0.85,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    depthTest: true,
    depthFunc: THREE.LessEqualDepth,
    side: THREE.FrontSide,
  });
}

/**
 * Creates a lifelike, UV-free studio human skin material featuring:
 * - Warm dermal subsurface scattering (SSS) wrap illumination & grazing translucency
 * - Triplanar 3D organic pore & epidermis roughness micro-variation
 * - Subtle anatomical tonal zones (cheeks, lips, eye sockets, joints)
 * - Soft crimson surface-projected pain zones (zero bleeding through the body)
 * - 100% Adreno/Mali mobile-safe GLSL (no pow(negative, 2.0) NaN or int-loop breaks)
 */
export function createRealisticSkinMaterial(
  gender: BodyGender,
): THREE.MeshPhysicalMaterial {
  const heightScale = gender === 'male' ? 1.69 : 1.639;
  const baseColor = gender === 'male' ? 0xd9a78b : 0xe3b69d;
  const painUniforms = createEmptyPainZoneUniforms();

  const mat = new THREE.MeshPhysicalMaterial({
    color: baseColor,
    roughness: 0.48,
    metalness: 0.0,
    sheen: 0.42,
    sheenRoughness: 0.62,
    sheenColor: new THREE.Color(0xf9d7c4),
    clearcoat: 0.06,
    clearcoatRoughness: 0.64,
    side: THREE.FrontSide,
    transparent: false,
    depthWrite: true,
  });

  mat.userData.painZoneUniforms = painUniforms;
  mat.userData.taKind = 'skin';
  mat.customProgramCacheKey = () => `ta-realistic-skin-v4-${gender}`;

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uBodyHeight = { value: heightScale };
    shader.uniforms.uPainZones = painUniforms.uPainZones;
    shader.uniforms.uPainZoneDirs = painUniforms.uPainZoneDirs;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vTaWorldPos;
         varying vec3 vTaWorldNorm;`,
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
         vTaWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vTaWorldNorm = normalize(mat3(modelMatrix) * objectNormal);`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uBodyHeight;
         varying vec3 vTaWorldPos;
         varying vec3 vTaWorldNorm;
         ${GLSL_NOISE_HELPERS}
         ${GLSL_PAIN_ZONE_EVAL}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         vec3 wp = vTaWorldPos;
         vec3 wn = normalize(vTaWorldNorm);
         float hNorm = clamp(wp.y / uBodyHeight, 0.0, 1.0);

         // Multi-scale organic epidermis variation
         float macroVar = taFbm(wp * 11.5);
         float microPore = taNoise3(wp * 135.0);
         float fineGrain = taNoise3(wp * 260.0);

         vec3 rosyTone = vec3(0.89, 0.56, 0.48);
         vec3 goldenTone = vec3(0.91, 0.75, 0.61);
         vec3 coolShadowTone = vec3(0.76, 0.62, 0.56);

         diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * (0.94 + macroVar * 0.12), 0.72);
         diffuseColor.rgb = mix(diffuseColor.rgb, rosyTone, smoothstep(0.55, 0.85, macroVar) * 0.08);
         diffuseColor.rgb = mix(diffuseColor.rgb, goldenTone, smoothstep(0.15, 0.45, macroVar) * 0.05);
         diffuseColor.rgb *= (0.975 + (microPore * 0.65 + fineGrain * 0.35) * 0.05);

         // Anatomical regional warmth using taSq() (never pow(negative, 2.0) -> avoids Adreno/Mali NaN)
         float faceMask = smoothstep(0.87, 0.94, hNorm) * smoothstep(0.01, 0.06, wp.z);
         float cheekWarmth = faceMask
           * exp(-taSq((abs(wp.x) - 0.032) / 0.025))
           * exp(-taSq((hNorm - 0.922) / 0.022));
         diffuseColor.rgb = mix(diffuseColor.rgb, rosyTone * 0.98, cheekWarmth * 0.24);

         float lipMask = faceMask
           * exp(-taSq(wp.x / 0.024))
           * exp(-taSq((hNorm - 0.896) / 0.009))
           * smoothstep(0.055, 0.085, wp.z);
         diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.72, 0.38, 0.36), lipMask * 0.38);

         float eyeSocketMask = faceMask
           * exp(-taSq((abs(wp.x) - 0.027) / 0.017))
           * exp(-taSq((hNorm - 0.942) / 0.013))
           * smoothstep(-0.2, -0.55, wn.y);
         diffuseColor.rgb *= (1.0 - eyeSocketMask * 0.14);

         float kneeWarmth = exp(-taSq((hNorm - 0.285) / 0.045)) * smoothstep(-0.1, 0.5, wn.z);
         float shoulderWarmth = exp(-taSq((hNorm - 0.81) / 0.06)) * smoothstep(0.10, 0.19, abs(wp.x));
         diffuseColor.rgb = mix(diffuseColor.rgb, rosyTone, (kneeWarmth * 0.09 + shoulderWarmth * 0.08));

         float downCrease = smoothstep(0.15, -0.82, wn.y);
         diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * coolShadowTone, downCrease * 0.22);

         float neckHollow = exp(-taSq((hNorm - 0.85) / 0.032)) * smoothstep(0.05, 0.0, abs(wp.x));
         diffuseColor.rgb *= (1.0 - neckHollow * 0.07);

         // Soft red pain-zone blush directly on the skin surface (never bleeds through)
         float skinPainMask = evalSurfacePainZone(wp, wn);
         vec3 painSurfaceTint = vec3(0.95, 0.16, 0.24);
         diffuseColor.rgb = mix(diffuseColor.rgb, painSurfaceTint, skinPainMask * 0.58);`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
         float skinPoreRough = taNoise3(vTaWorldPos * 165.0);
         float skinZoneOil = smoothstep(0.88, 0.95, clamp(vTaWorldPos.y / uBodyHeight, 0.0, 1.0)) * smoothstep(0.04, 0.09, vTaWorldPos.z);
         roughnessFactor = clamp(roughnessFactor + (skinPoreRough - 0.5) * 0.11 - skinZoneOil * 0.07, 0.34, 0.68);`,
      )
      .replace(
        '#include <dithering_fragment>',
        `// Warm dermal subsurface scattering (SSS) wrap + grazing translucency + gentle pain-zone radiance
         vec3 sssViewDir = normalize(cameraPosition - vTaWorldPos);
         vec3 sssNorm = normalize(vTaWorldNorm);
         vec3 sssKeyDir = normalize(vec3(1.8, 2.6, 2.5));
         float ndl = dot(sssNorm, sssKeyDir);
         float wrapBand = clamp((ndl + 0.45) / 1.45, 0.0, 1.0) - clamp(ndl, 0.0, 1.0);
         float fresnelBase = max(1.0 - clamp(abs(dot(sssNorm, sssViewDir)), 0.0, 1.0), 0.0001);
         float fresnelSss = pow(fresnelBase, 2.35);
         vec3 dermalScatter = vec3(0.92, 0.36, 0.22) * (wrapBand * 0.14 + fresnelSss * 0.095);
         float painEmit = evalSurfacePainZone(vTaWorldPos, sssNorm);
         vec3 painGlow = vec3(0.98, 0.18, 0.28) * painEmit * 0.28;
         gl_FragColor.rgb += (dermalScatter + painGlow) * gl_FragColor.a;
         #include <dithering_fragment>`,
      );
  };

  return mat;
}

/**
 * Depth pre-pass material used beneath the semi-transparent The Ark hologram
 * so limbs and torso never show messy double-layered self-overlap artifacts.
 * Uses positive polygonOffset so tile-based mobile GPUs never Z-cull the hologram surface.
 */
export function createHoloDepthPrepassMaterial(): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    colorWrite: false,
    depthWrite: true,
    depthTest: true,
    side: THREE.FrontSide,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  });
}

/**
 * Semi-transparent "The Ark" Sci-Fi cyan hologram material with:
 * - Deep navy-cyan translucent interior + crisp ice-cyan Fresnel silhouette edges
 * - Fine horizontal medical scanlines & delicate anatomical contour shading
 * - Surface-projected crimson pain-zone glow matching the active pain region
 */
export function createTheArkHoloMaterial(
  gender: BodyGender,
): THREE.ShaderMaterial {
  const heightScale = gender === 'male' ? 1.69 : 1.639;
  const painUniforms = createEmptyPainZoneUniforms();

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uBodyHeight: { value: heightScale },
      uPainZones: painUniforms.uPainZones,
      uPainZoneDirs: painUniforms.uPainZoneDirs,
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uBodyHeight;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      ${GLSL_PAIN_ZONE_EVAL}

      void main() {
        vec3 wn = normalize(vWorldNorm);
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float ndv = clamp(abs(dot(wn, viewDir)), 0.0, 1.0);
        float rimBase = max(1.0 - ndv, 0.0001);

        // Crisp Fresnel rim glow for unmistakable sci-fi hologram volume
        float fresnel = pow(rimBase, 2.05);
        float sharpRim = pow(rimBase, 4.2);

        // Fine horizontal medical scanlines + subtle major measurement bands every 10 cm
        float fineScan = 0.5 + 0.5 * sin(vWorldPos.y * 285.0);
        float fineLine = smoothstep(0.62, 0.96, fineScan);
        float majorBand = smoothstep(0.955, 0.996, 0.5 + 0.5 * sin(vWorldPos.y * 62.8318));

        // Gentle studio directional sculpting so anatomical landmarks stay clear
        vec3 keyDir = normalize(vec3(0.45, 0.65, 0.62));
        float sculpt = clamp(dot(wn, keyDir) * 0.5 + 0.5, 0.0, 1.0);

        // The Ark palette: deep starship navy core -> luminous ice-cyan (#38E8FF) contours
        vec3 deepCore = vec3(0.035, 0.145, 0.275);
        vec3 midCyan = vec3(0.09, 0.52, 0.74);
        vec3 brightCyan = vec3(0.32, 0.93, 1.0);

        vec3 col = mix(deepCore, midCyan, sculpt * 0.55 + fresnel * 0.45);
        col += brightCyan * (fresnel * 0.52 + sharpRim * 0.68);
        col += brightCyan * (fineLine * 0.10 + majorBand * 0.22);

        // Subtle base-to-crown vertical hologram shimmer
        float hNorm = clamp(vWorldPos.y / uBodyHeight, 0.0, 1.0);
        col *= (0.90 + 0.16 * hNorm);

        // Semi-transparent center so dimmed rear trigger points remain softly legible
        float alpha = clamp(0.24 + fresnel * 0.56 + fineLine * 0.07 + majorBand * 0.12, 0.22, 0.88);

        // Soft crimson-coral pain-zone marking directly on the hologram surface
        float painMask = evalSurfacePainZone(vWorldPos, wn);
        if (painMask > 0.001) {
          vec3 painColor = vec3(1.0, 0.24, 0.34);
          col = mix(col, painColor, painMask * 0.72);
          col += painColor * painMask * 0.28;
          alpha = clamp(alpha + painMask * 0.26, 0.22, 0.94);
        }

        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    depthFunc: THREE.LessEqualDepth,
    side: THREE.FrontSide,
  });

  mat.userData.painZoneUniforms = painUniforms;
  return mat;
}
