import * as THREE from 'three';
import type { BodyGender } from '../data/triggerPoints';

export const MAX_PAIN_ZONES = 6;
export const MAX_HOVER_ZONES = 4;

export interface ActivePainZoneUniform {
  center: THREE.Vector3;
  normal: THREE.Vector3;
  radius: number;
}

export interface PainZoneUniformHandles {
  uPainZones: { value: THREE.Vector4[] };
  uPainZoneDirs: { value: THREE.Vector3[] };
}

export interface HoverZoneUniformHandles {
  uHoverZones: { value: THREE.Vector4[] };
  uHoverZoneDirs: { value: THREE.Vector3[] };
}

function createEmptyZoneUniformArray(count: number): {
  zones: THREE.Vector4[];
  dirs: THREE.Vector3[];
} {
  const zones: THREE.Vector4[] = [];
  const dirs: THREE.Vector3[] = [];
  for (let i = 0; i < count; i++) {
    zones.push(new THREE.Vector4(0, -10, 0, 0.0));
    dirs.push(new THREE.Vector3(0, 0, 1));
  }
  return { zones, dirs };
}

function createEmptyPainZoneUniforms(): PainZoneUniformHandles {
  const { zones, dirs } = createEmptyZoneUniformArray(MAX_PAIN_ZONES);
  return {
    uPainZones: { value: zones },
    uPainZoneDirs: { value: dirs },
  };
}

function createEmptyHoverZoneUniforms(): HoverZoneUniformHandles {
  const { zones, dirs } = createEmptyZoneUniformArray(MAX_HOVER_ZONES);
  return {
    uHoverZones: { value: zones },
    uHoverZoneDirs: { value: dirs },
  };
}

/**
 * Updates the shader-projected active surface pain-zone uniforms on the
 * The Ark hologram material.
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

/**
 * Updates the subtle hover-preview pain-zone uniforms on the The Ark hologram
 * material when hovering an anatomical zone with the pointer.
 */
export function updateMaterialHoverZones(
  material: THREE.Material,
  zones: ActivePainZoneUniform[],
): void {
  const handles = material.userData.hoverZoneUniforms as
    | HoverZoneUniformHandles
    | undefined;
  if (!handles) return;

  const count = Math.min(zones.length, MAX_HOVER_ZONES);
  for (let i = 0; i < MAX_HOVER_ZONES; i++) {
    if (i < count) {
      const z = zones[i];
      handles.uHoverZones.value[i].set(
        z.center.x,
        z.center.y,
        z.center.z,
        Math.max(0.012, z.radius),
      );
      handles.uHoverZoneDirs.value[i].copy(z.normal).normalize();
    } else {
      handles.uHoverZones.value[i].set(0, -10, 0, 0.0);
      handles.uHoverZoneDirs.value[i].set(0, 0, 1);
    }
  }
}

const GLSL_PAIN_ZONE_EVAL = /* glsl */ `
uniform vec4 uPainZones[${MAX_PAIN_ZONES}];
uniform vec3 uPainZoneDirs[${MAX_PAIN_ZONES}];
uniform vec4 uHoverZones[${MAX_HOVER_ZONES}];
uniform vec3 uHoverZoneDirs[${MAX_HOVER_ZONES}];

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

float evalSurfaceHoverZone(vec3 wp, vec3 wn) {
  float mask = 0.0;
  for (int i = 0; i < ${MAX_HOVER_ZONES}; i++) {
    float radius = uHoverZones[i].w;
    if (radius > 0.005) {
      vec3 center = uHoverZones[i].xyz;
      float d = length(wp - center);
      if (d < radius * 1.38) {
        float normD = d / max(radius * 0.74, 0.01);
        float radial = exp(-normD * normD * 1.25);
        float sideAlign = smoothstep(-0.15, 0.38, dot(wn, uHoverZoneDirs[i]));
        mask = max(mask, radial * sideAlign);
      }
    }
  }
  return clamp(mask, 0.0, 1.0);
}
`;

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
 * - Subtle amber-coral hover-preview highlight when inspecting clickable pain zones
 * - Surface-projected crimson pain-zone glow matching the active pain region
 */
export function createTheArkHoloMaterial(
  gender: BodyGender,
): THREE.ShaderMaterial {
  const heightScale = gender === 'male' ? 1.69 : 1.639;
  const painUniforms = createEmptyPainZoneUniforms();
  const hoverUniforms = createEmptyHoverZoneUniforms();

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uBodyHeight: { value: heightScale },
      uPainZones: painUniforms.uPainZones,
      uPainZoneDirs: painUniforms.uPainZoneDirs,
      uHoverZones: hoverUniforms.uHoverZones,
      uHoverZoneDirs: hoverUniforms.uHoverZoneDirs,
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

        // Subtle warm-coral hover preview highlight on unselected clickable zones
        float hoverMask = evalSurfaceHoverZone(vWorldPos, wn) * (1.0 - painMask * 0.85);
        if (hoverMask > 0.001) {
          vec3 hoverColor = vec3(1.0, 0.54, 0.36);
          col = mix(col, hoverColor, hoverMask * 0.44);
          col += hoverColor * hoverMask * 0.16;
          alpha = clamp(alpha + hoverMask * 0.15, 0.22, 0.92);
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
  mat.userData.hoverZoneUniforms = hoverUniforms;
  return mat;
}
