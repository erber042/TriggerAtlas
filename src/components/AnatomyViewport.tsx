import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import {
  PAIN_REGIONS,
  TRIGGER_POINTS,
  getPointPosition,
  getPointSurfaceDir,
  getTriggerPointsForRegion,
  type BodyGender,
  type CameraPreset,
  type PainRegion,
  type Vec3Tuple,
} from '../data/triggerPoints';
import { useLocale } from '../i18n/LocaleContext';
import { localizeRegion, localizeTriggerPoint } from '../i18n/localizeAnatomy';
import {
  createFallbackHoloMaterial,
  createHoloDepthPrepassMaterial,
  createTheArkHoloMaterial,
  updateMaterialHoverZones,
  updateMaterialPainZones,
  type ActivePainZoneUniform,
} from '../three/anatomyMaterials';
import { loadEmbeddedAnatomyBuffer } from '../three/embeddedModels';

interface AnatomyViewportProps {
  gender: BodyGender;
  showAllPoints: boolean;
  selectedRegionId: string | null;
  selectedPointId: string | null;
  cameraPresetRequest: { preset: CameraPreset; nonce: number } | null;
  onSelectRegion: (regionId: string) => void;
  onSelectPoint: (pointId: string, side: 'left' | 'right') => void;
}

interface LoadedBodyRig {
  root: THREE.Group;
  skinMeshes: THREE.Mesh[];
  holoDepthMeshes: THREE.Mesh[];
  holoMaterial: THREE.ShaderMaterial;
  fallbackHoloMaterial: THREE.MeshLambertMaterial;
  useFallbackHolo: boolean;
  dispose: () => void;
}

interface MarkerRuntimeEntry {
  holder: THREE.Group;
  coreMesh: THREE.Mesh;
  haloRing: THREE.Mesh;
  hitMesh: THREE.Mesh;
  surfaceNormal: THREE.Vector3;
  worldPos: THREE.Vector3;
  isSelected: boolean;
  isPrimary: boolean;
  isDimmed: boolean;
  isFrontFacing: boolean;
}

const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _zoneDir = new THREE.Vector3();
const _viewDir = new THREE.Vector3();
const _rayOrigin = new THREE.Vector3();
const _rayDir = new THREE.Vector3();
const _snapRaycaster = new THREE.Raycaster();
const _hitNormal = new THREE.Vector3();

function createArkScannerFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const cx = 256;
  const cy = 256;

  const rad = ctx.createRadialGradient(cx, cy, 18, cx, cy, 245);
  rad.addColorStop(0, 'rgba(3, 8, 18, 0.85)');
  rad.addColorStop(0.45, 'rgba(8, 32, 56, 0.42)');
  rad.addColorStop(0.78, 'rgba(56, 232, 255, 0.14)');
  rad.addColorStop(1, 'rgba(5, 10, 20, 0.0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const isCardinal = i % 9 === 0;
    const r0 = isCardinal ? 180 : i % 3 === 0 ? 188 : 196;
    const r1 = 212;
    ctx.strokeStyle = isCardinal
      ? 'rgba(255, 122, 26, 0.65)'
      : 'rgba(56, 232, 255, 0.34)';
    ctx.lineWidth = isCardinal ? 2.5 : 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(56, 232, 255, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 216, cy);
  ctx.lineTo(cx + 216, cy);
  ctx.moveTo(cx, cy - 216);
  ctx.lineTo(cx, cy + 216);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function findClosestPainRegion(
  hitPoint: THREE.Vector3,
  hitNormal: THREE.Vector3,
  gender: BodyGender,
): PainRegion | null {
  let bestRegion: PainRegion | null = null;
  let bestScore = Infinity;

  for (const region of PAIN_REGIONS) {
    for (const zone of region.painZones) {
      const c = gender === 'male' ? zone.centerMale : zone.centerFemale;
      const sides: (1 | -1)[] = zone.mirrorX ? [1, -1] : [1];

      for (const s of sides) {
        _vec3A.set(c.x * s, c.y, c.z);
        _zoneDir
          .set(zone.surfaceDir.x * s, zone.surfaceDir.y, zone.surfaceDir.z)
          .normalize();

        const dot = hitNormal.dot(_zoneDir);
        const alignPenalty =
          dot < -0.15 ? 0.36 : dot < 0.38 ? (0.38 - dot) * 0.44 : 0;

        const dist = hitPoint.distanceTo(_vec3A);
        const radiusBias = (dist / Math.max(0.055, zone.radius)) * 0.012;
        const score = dist * 0.88 + radiusBias + alignPenalty;

        if (score < bestScore) {
          bestScore = score;
          bestRegion = region;
        }
      }
    }
  }

  return bestRegion;
}

function snapToMeshSurface(
  basePos: Vec3Tuple,
  surfaceDir: Vec3Tuple,
  meshes: THREE.Mesh[],
  outwardOffset = 0.0045,
): { pos: THREE.Vector3; normal: THREE.Vector3 } {
  _rayDir.set(surfaceDir.x, surfaceDir.y, surfaceDir.z).normalize();
  if (_rayDir.lengthSq() < 0.01) {
    _rayDir.set(0, 0, 1);
  }

  if (meshes.length > 0) {
    _rayOrigin
      .set(basePos.x, basePos.y, basePos.z)
      .addScaledVector(_rayDir, 0.28);
    _vec3A.copy(_rayDir).negate();
    _snapRaycaster.set(_rayOrigin, _vec3A);
    _snapRaycaster.near = 0.01;
    _snapRaycaster.far = 0.56;

    const hits = _snapRaycaster.intersectObjects(meshes, false);
    if (hits.length > 0) {
      // Pick the hit closest to our anatomical target point to avoid jumping onto an arm
      let bestHit = hits[0];
      let bestDistSq = Infinity;
      _vec3B.set(basePos.x, basePos.y, basePos.z);
      for (const h of hits) {
        const dSq = h.point.distanceToSquared(_vec3B);
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestHit = h;
        }
      }

      if (bestHit.face) {
        _hitNormal
          .copy(bestHit.face.normal)
          .transformDirection(bestHit.object.matrixWorld)
          .normalize();
      } else {
        _hitNormal.copy(_rayDir);
      }

      // Guard against inverted face normals
      if (_hitNormal.dot(_rayDir) < 0) {
        _hitNormal.copy(_rayDir);
      }

      return {
        pos: bestHit.point.clone().addScaledVector(_hitNormal, outwardOffset),
        normal: _hitNormal.clone(),
      };
    }
  }

  return {
    pos: new THREE.Vector3(basePos.x, basePos.y, basePos.z),
    normal: _rayDir.clone(),
  };
}

function getCameraForPreset(
  preset: CameraPreset,
  gender: BodyGender,
  aspect = 1.2,
): { pos: THREE.Vector3; target: THREE.Vector3 } {
  const isPortrait = aspect < 0.85;
  const distScale = isPortrait ? 1.42 : 1.0;
  const cy = gender === 'male'
    ? (isPortrait ? 0.81 : 0.87)
    : (isPortrait ? 0.79 : 0.84);

  switch (preset) {
    case 'back':
      return {
        pos: new THREE.Vector3(0.06, cy + 0.08, -2.25 * distScale),
        target: new THREE.Vector3(0, cy, 0),
      };
    case 'left':
      return {
        pos: new THREE.Vector3(2.2 * distScale, cy + 0.08, 0.2),
        target: new THREE.Vector3(0, cy, 0),
      };
    case 'right':
      return {
        pos: new THREE.Vector3(-2.2 * distScale, cy + 0.08, 0.2),
        target: new THREE.Vector3(0, cy, 0),
      };
    case 'front':
    case 'reset':
    default:
      return {
        pos: new THREE.Vector3(0.22, cy + 0.1, 2.25 * distScale),
        target: new THREE.Vector3(0, cy, 0),
      };
  }
}

export function AnatomyViewport({
  gender,
  showAllPoints,
  selectedRegionId,
  selectedPointId,
  cameraPresetRequest,
  onSelectRegion,
  onSelectPoint,
}: AnatomyViewportProps) {
  const { locale, ui } = useLocale();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [diagnosticIssue, setDiagnosticIssue] = useState<string | null>(null);
  const [loadingState, setLoadingState] = useState<{
    active: boolean;
    label: string;
    error: string | null;
  }>({
    active: true,
    label: ui.viewport.initModel,
    error: null,
  });

  const callbacksRef = useRef({ onSelectRegion, onSelectPoint });
  callbacksRef.current = { onSelectRegion, onSelectPoint };

  const stateRef = useRef({
    gender,
    showAllPoints,
    selectedRegionId,
    selectedPointId,
    locale,
    ui,
  });
  stateRef.current = {
    gender,
    showAllPoints,
    selectedRegionId,
    selectedPointId,
    locale,
    ui,
  };

  const sceneApiRef = useRef<{
    requestRender: () => void;
    ensureModelLoaded: (targetGender: BodyGender) => void;
    syncVisibility: () => void;
    syncMarkers: () => void;
    animateCameraTo: (pos: THREE.Vector3, target: THREE.Vector3) => void;
    getAspect: () => number;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isTouchPrimary =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(pointer: coarse)').matches;

    const getViewportSize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(
        1,
        Math.round(container.clientWidth || rect.width || window.innerWidth || 360),
      );
      const h = Math.max(
        1,
        Math.round(
          container.clientHeight ||
            rect.height ||
            Math.max(320, window.innerHeight - 120),
        ),
      );
      return { width: w, height: h };
    };

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isTouchPrimary,
        alpha: false,
        preserveDrawingBuffer: isTouchPrimary,
        powerPreference: isTouchPrimary ? 'default' : 'high-performance',
      });
    } catch {
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: false,
          alpha: false,
          preserveDrawingBuffer: isTouchPrimary,
          powerPreference: 'default',
        });
      } catch (err) {
        const msg =
          err instanceof Error
            ? stateRef.current.ui.viewport.webglStartFailed(err.message)
            : stateRef.current.ui.viewport.webglUnavailable;
        setLoadingState({
          active: false,
          label: '',
          error: msg,
        });
        setDiagnosticIssue(msg);
        return;
      }
    }

    let gpuLabel = 'Unbekannt';
    let glVersionLabel = 'WebGL';
    const isSoftwareGl = (() => {
      try {
        const gl = renderer.getContext();
        glVersionLabel = String(gl.getParameter(gl.VERSION) || 'WebGL');
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        if (gpu) gpuLabel = gpu;
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return false;
      }
    })();

    const enableShadows = !isSoftwareGl && !isTouchPrimary;
    const { width, height } = getViewportSize();
    const initialAspect = width / Math.max(1, height);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.07;
    renderer.setPixelRatio(
      isSoftwareGl
        ? 1
        : Math.min(window.devicePixelRatio || 1, isTouchPrimary ? 1.5 : 2),
    );
    renderer.setSize(width, height, false);
    renderer.shadowMap.enabled = enableShadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
      setDiagnosticIssue(
        stateRef.current.ui.viewport.webglContextLost(glVersionLabel, gpuLabel),
      );
    };
    const handleContextRestored = () => {
      setContextLost(false);
      setDiagnosticIssue(null);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      handleContextRestored,
    );

    // The Ark Deep Spacecraft Navy Atmosphere
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050a14);
    scene.fog = new THREE.FogExp2(0x050a14, 0.056);

    // Skip HalfFloat PMREM on touch mobile GPUs to avoid Adreno/Mali FBO corruption;
    // studio directional & hemisphere lights below compensate seamlessly.
    let envTexture: THREE.Texture | null = null;
    if (!isTouchPrimary) {
      try {
        const pmremGenerator = new THREE.PMREMGenerator(renderer);
        envTexture = pmremGenerator.fromScene(
          new RoomEnvironment(),
          0.04,
        ).texture;
        scene.environment = envTexture;
        scene.environmentIntensity = 0.72;
        pmremGenerator.dispose();
      } catch {
        envTexture = null;
      }
    }

    const camera = new THREE.PerspectiveCamera(37, initialAspect, 0.08, 25);
    const initialCam = getCameraForPreset(
      'front',
      stateRef.current.gender,
      initialAspect,
    );
    camera.position.copy(initialCam.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(initialCam.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.075;
    controls.rotateSpeed = 0.85;
    controls.zoomSpeed = 0.95;
    controls.minDistance = 0.45;
    controls.maxDistance = 4.2;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.minPolarAngle = Math.PI * 0.06;
    controls.update();

    // Sculpted Med-Bay Portrait Lighting (Warm Clinical Key + Ark Ice-Cyan Rim)
    const hemiLight = new THREE.HemisphereLight(
      0xbbe9ff,
      0x0b1629,
      envTexture ? 0.85 : 1.18,
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(
      0xfff5ea,
      envTexture ? 2.1 : 2.35,
    );
    keyLight.position.set(1.85, 2.65, 2.55);
    keyLight.castShadow = enableShadows;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 8;
    keyLight.shadow.camera.left = -1.25;
    keyLight.shadow.camera.right = 1.25;
    keyLight.shadow.camera.top = 2.0;
    keyLight.shadow.camera.bottom = -0.25;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x7fd8ff, 0.95);
    fillLight.position.set(-2.35, 1.55, 1.75);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x38e8ff, 1.38);
    rimLight.position.set(-0.35, 2.15, -2.55);
    scene.add(rimLight);

    const orangeAccentLight = new THREE.DirectionalLight(0xff7a1a, 0.34);
    orangeAccentLight.position.set(1.6, 0.55, -1.8);
    scene.add(orangeAccentLight);

    // The Ark Med-Bay Holographic Scanner Pedestal
    const scannerFloorTex = createArkScannerFloorTexture();
    scannerFloorTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const stageGroup = new THREE.Group();

    const pedestalGeo = new THREE.CylinderGeometry(0.56, 0.64, 0.04, 64);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x0a172b,
      roughness: 0.34,
      metalness: 0.62,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.set(0, -0.02, 0);
    pedestal.receiveShadow = true;
    stageGroup.add(pedestal);

    const outerRingGeo = new THREE.RingGeometry(0.542, 0.562, 72);
    outerRingGeo.rotateX(-Math.PI / 2);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x38e8ff,
      transparent: true,
      opacity: 0.85,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.position.set(0, 0.002, 0);
    stageGroup.add(outerRing);

    const innerRingGeo = new THREE.RingGeometry(0.412, 0.422, 64);
    innerRingGeo.rotateX(-Math.PI / 2);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xff7a1a,
      transparent: true,
      opacity: 0.48,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.position.set(0, 0.0025, 0);
    stageGroup.add(innerRing);

    const haloGeo = new THREE.PlaneGeometry(1.42, 1.42);
    haloGeo.rotateX(-Math.PI / 2);
    const haloMat = new THREE.MeshBasicMaterial({
      map: scannerFloorTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.9,
    });
    const haloPlane = new THREE.Mesh(haloGeo, haloMat);
    haloPlane.position.set(0, 0.003, 0);
    stageGroup.add(haloPlane);

    scene.add(stageGroup);

    const holoDepthPrepassMat = createHoloDepthPrepassMaterial();
    const rigs: Partial<Record<BodyGender, LoadedBodyRig>> = {};
    const loadingPromises: Partial<Record<BodyGender, Promise<void>>> = {};

    // Trigger Point Markers
    const triggerMarkerGroup = new THREE.Group();
    scene.add(triggerMarkerGroup);

    const markerEntries: MarkerRuntimeEntry[] = [];
    const markerHitMeshes: THREE.Mesh[] = [];

    const markerGeoCore = new THREE.SphereGeometry(
      isTouchPrimary ? 0.0115 : 0.0095,
      18,
      14,
    );
    const markerGeoHit = new THREE.SphereGeometry(
      isTouchPrimary ? 0.036 : 0.028,
      10,
      8,
    );
    const markerGeoRing = new THREE.RingGeometry(
      isTouchPrimary ? 0.0155 : 0.0135,
      isTouchPrimary ? 0.021 : 0.0185,
      26,
    );
    const hitMatInvisible = new THREE.MeshBasicMaterial({ visible: false });

    // Front-facing crisp marker materials (STRICT depthTest: true so body always occludes!)
    const cyanPinMat = new THREE.MeshStandardMaterial({
      color: 0x38e8ff,
      emissive: 0x00c8ff,
      emissiveIntensity: 1.05,
      roughness: 0.18,
      metalness: 0.2,
      depthTest: true,
      depthWrite: true,
    });
    const cyanSecondaryPinMat = new THREE.MeshStandardMaterial({
      color: 0x38e8ff,
      emissive: 0x0ea5c6,
      emissiveIntensity: 0.62,
      roughness: 0.28,
      metalness: 0.15,
      transparent: true,
      opacity: 0.78,
      depthTest: true,
      depthWrite: true,
    });
    const goldPinMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xeab308,
      emissiveIntensity: 1.22,
      roughness: 0.16,
      metalness: 0.25,
      depthTest: true,
      depthWrite: true,
    });
    const amberPinMat = new THREE.MeshStandardMaterial({
      color: 0xff7a1a,
      emissive: 0xff5e00,
      emissiveIntensity: 1.35,
      roughness: 0.16,
      metalness: 0.22,
      depthTest: true,
      depthWrite: true,
    });
    const ringCyanMat = new THREE.MeshBasicMaterial({
      color: 0x8ef3ff,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthTest: true,
      depthWrite: false,
    });
    const ringGoldMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.94,
      side: THREE.DoubleSide,
      depthTest: true,
      depthWrite: false,
    });
    const ringAmberMat = new THREE.MeshBasicMaterial({
      color: 0xffb878,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
      depthTest: true,
      depthWrite: false,
    });

    // Dimmed front-facing marker material for non-region points when a region/point is active
    const cyanDimPinMat = new THREE.MeshBasicMaterial({
      color: 0x38e8ff,
      transparent: true,
      opacity: 0.26,
      depthTest: true,
      depthWrite: false,
    });

    // Dimmed ghost marker materials used ONLY for back-side points in Holo mode
    const cyanBackPinMat = new THREE.MeshBasicMaterial({
      color: 0x38b6d8,
      transparent: true,
      opacity: 0.2,
      depthTest: false,
      depthWrite: false,
    });
    const goldBackPinMat = new THREE.MeshBasicMaterial({
      color: 0xeab308,
      transparent: true,
      opacity: 0.34,
      depthTest: false,
      depthWrite: false,
    });
    const amberBackPinMat = new THREE.MeshBasicMaterial({
      color: 0xff8c3a,
      transparent: true,
      opacity: 0.38,
      depthTest: false,
      depthWrite: false,
    });

    const gltfLoader = new GLTFLoader();

    // Auto-fallback to clean translucent Holo material if any mobile driver rejects custom shader compilation
    renderer.debug.onShaderError = (_gl, _program, _vs, _fs) => {
      let switched = false;
      for (const rig of [rigs.male, rigs.female]) {
        if (rig && !rig.useFallbackHolo) {
          rig.useFallbackHolo = true;
          switched = true;
        }
      }
      if (switched) {
        syncVisibility();
      }
    };

    let activeCamAnim: {
      targetPos: THREE.Vector3;
      targetLook: THREE.Vector3;
    } | null = null;
    let lastTime = performance.now();

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let framesRendered = 0;
    let healthChecked = false;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    /**
     * Updates every visible trigger point's appearance and depth behavior against the current camera:
     * - Selected point: vivid Ark orange (1.32x + halo ring)
     * - Primary region points (1–2 most likely): luminous gold (1.16x + halo ring)
     * - Secondary region points: smaller, calmer cyan (0.70x, no heavy ring)
     * - Non-region points when "Show all points" is on: softly dimmed cyan (0.48x)
     */
    function updateMarkerVisibilityForCamera() {
      const hasActiveRegion = Boolean(stateRef.current.selectedRegionId);
      const hasActiveSelection = Boolean(
        hasActiveRegion || stateRef.current.selectedPointId,
      );

      for (let i = 0; i < markerEntries.length; i++) {
        const entry = markerEntries[i];
        _viewDir.subVectors(camera.position, entry.worldPos).normalize();
        const facingDot = entry.surfaceNormal.dot(_viewDir);
        const isFront = facingDot > 0.08;
        entry.isFrontFacing = isFront;
        entry.holder.visible = true;

        if (isFront) {
          if (entry.isSelected) {
            entry.coreMesh.material = amberPinMat;
            entry.coreMesh.scale.setScalar(1.32);
            entry.coreMesh.renderOrder = 24;

            entry.haloRing.visible = true;
            entry.haloRing.material = ringAmberMat;
            entry.haloRing.scale.setScalar(1.44);
            entry.haloRing.renderOrder = 25;
            entry.haloRing.quaternion.copy(camera.quaternion);
          } else if (entry.isPrimary) {
            entry.coreMesh.material = goldPinMat;
            entry.coreMesh.scale.setScalar(1.16);
            entry.coreMesh.renderOrder = 22;

            entry.haloRing.visible = true;
            entry.haloRing.material = ringGoldMat;
            entry.haloRing.scale.setScalar(1.22);
            entry.haloRing.renderOrder = 23;
            entry.haloRing.quaternion.copy(camera.quaternion);
          } else if (entry.isDimmed) {
            entry.coreMesh.material = cyanDimPinMat;
            entry.coreMesh.scale.setScalar(0.48);
            entry.coreMesh.renderOrder = 17;
            entry.haloRing.visible = false;
          } else if (hasActiveRegion) {
            entry.coreMesh.material = cyanSecondaryPinMat;
            entry.coreMesh.scale.setScalar(0.7);
            entry.coreMesh.renderOrder = 19;
            entry.haloRing.visible = false;
          } else {
            entry.coreMesh.material = cyanPinMat;
            entry.coreMesh.scale.setScalar(0.78);
            entry.coreMesh.renderOrder = 20;

            entry.haloRing.visible = true;
            entry.haloRing.material = ringCyanMat;
            entry.haloRing.scale.setScalar(0.8);
            entry.haloRing.renderOrder = 21;
            entry.haloRing.quaternion.copy(camera.quaternion);
          }
        } else {
          // Holo mode rear-side markers: softly ghosted with clear primary distinction
          entry.coreMesh.material = entry.isSelected
            ? amberBackPinMat
            : entry.isPrimary
              ? goldBackPinMat
              : cyanBackPinMat;
          const backScale = entry.isSelected
            ? 0.84
            : entry.isPrimary
              ? 0.68
              : entry.isDimmed
                ? 0.38
                : hasActiveSelection
                  ? 0.44
                  : 0.5;
          entry.coreMesh.scale.setScalar(backScale);
          entry.coreMesh.renderOrder = entry.isSelected || entry.isPrimary ? 4 : 3;
          entry.haloRing.visible = false;
        }
      }
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const delta = Math.min(0.1, (now - lastTime) / 1000);
        lastTime = now;

        let needsMoreFrames = false;

        if (activeCamAnim) {
          const k = 7.5;
          camera.position.x = THREE.MathUtils.damp(
            camera.position.x,
            activeCamAnim.targetPos.x,
            k,
            delta,
          );
          camera.position.y = THREE.MathUtils.damp(
            camera.position.y,
            activeCamAnim.targetPos.y,
            k,
            delta,
          );
          camera.position.z = THREE.MathUtils.damp(
            camera.position.z,
            activeCamAnim.targetPos.z,
            k,
            delta,
          );
          controls.target.x = THREE.MathUtils.damp(
            controls.target.x,
            activeCamAnim.targetLook.x,
            k,
            delta,
          );
          controls.target.y = THREE.MathUtils.damp(
            controls.target.y,
            activeCamAnim.targetLook.y,
            k,
            delta,
          );
          controls.target.z = THREE.MathUtils.damp(
            controls.target.z,
            activeCamAnim.targetLook.z,
            k,
            delta,
          );

          const distPos = camera.position.distanceTo(activeCamAnim.targetPos);
          const distTarget = controls.target.distanceTo(
            activeCamAnim.targetLook,
          );
          if (distPos < 0.008 && distTarget < 0.008) {
            camera.position.copy(activeCamAnim.targetPos);
            controls.target.copy(activeCamAnim.targetLook);
            activeCamAnim = null;
          } else {
            needsMoreFrames = true;
          }
        }

        controls.update();
        updateMarkerVisibilityForCamera();

        try {
          renderer.render(scene, camera);
          framesRendered += 1;

          if (!healthChecked && rigs[stateRef.current.gender]) {
            healthChecked = true;
            const gl = renderer.getContext();
            const glErr = gl ? gl.getError() : 0;
            const rect = renderer.domElement.getBoundingClientRect();
            if (gl?.isContextLost()) {
              setDiagnosticIssue(
                stateRef.current.ui.viewport.webglContextInterrupted(
                  glVersionLabel,
                  gpuLabel,
                ),
              );
            } else if (rect.width < 40 || rect.height < 40) {
              setDiagnosticIssue(
                stateRef.current.ui.viewport.webglInvalidSize(
                  Math.round(rect.width),
                  Math.round(rect.height),
                  glVersionLabel,
                ),
              );
            } else if (glErr && glErr !== gl.NO_ERROR) {
              setDiagnosticIssue(
                stateRef.current.ui.viewport.webglErrorCode(
                  glErr.toString(16).toUpperCase(),
                  glVersionLabel,
                  gpuLabel,
                ),
              );
            } else {
              setDiagnosticIssue(null);
            }
          }
        } catch (err) {
          const msg = err instanceof Error ? err.message : 'WebGL error';
          setDiagnosticIssue(
            stateRef.current.ui.viewport.webglRenderError(
              msg,
              glVersionLabel,
              gpuLabel,
            ),
          );
        }

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsMoreFrames) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    const snappedRegionZoneCache = new Map<string, ActivePainZoneUniform[]>();

    function getSnappedZonesForRegion(
      region: PainRegion,
      g: BodyGender,
      snapSurfaceMeshes: THREE.Mesh[],
    ): ActivePainZoneUniform[] {
      const cacheKey = `${g}:${region.id}`;
      const cached = snappedRegionZoneCache.get(cacheKey);
      if (cached) return cached;

      const uniforms: ActivePainZoneUniform[] = [];
      for (const zone of region.painZones) {
        const baseCenter = g === 'male' ? zone.centerMale : zone.centerFemale;
        const sides: (1 | -1)[] = zone.mirrorX ? [1, -1] : [1];
        for (const s of sides) {
          const snapped = snapToMeshSurface(
            { x: baseCenter.x * s, y: baseCenter.y, z: baseCenter.z },
            {
              x: zone.surfaceDir.x * s,
              y: zone.surfaceDir.y,
              z: zone.surfaceDir.z,
            },
            snapSurfaceMeshes,
            0.0,
          );
          uniforms.push({
            center: snapped.pos,
            normal: snapped.normal,
            radius: zone.radius,
          });
        }
      }
      if (snapSurfaceMeshes.length > 0) {
        snappedRegionZoneCache.set(cacheKey, uniforms);
      }
      return uniforms;
    }

    function syncVisibility() {
      const { gender: g } = stateRef.current;

      if (rigs.male) rigs.male.root.visible = g === 'male';
      if (rigs.female) rigs.female.root.visible = g === 'female';

      const loaded = [rigs.male, rigs.female].filter(
        (r): r is LoadedBodyRig => Boolean(r),
      );

      for (const rig of loaded) {
        const activeHoloMat = rig.useFallbackHolo
          ? rig.fallbackHoloMaterial
          : rig.holoMaterial;
        for (const sm of rig.skinMeshes) {
          sm.material = activeHoloMat;
          sm.castShadow = false;
          sm.receiveShadow = false;
          sm.renderOrder = 5;
        }
        for (const dm of rig.holoDepthMeshes) {
          dm.visible = !rig.useFallbackHolo;
        }
      }

      requestRender();
    }

    let hoveredRegionId: string | null = null;

    function clearHoveredZone(shouldRender = true) {
      if (hoveredRegionId === null) return;
      hoveredRegionId = null;
      const activeRig = rigs[stateRef.current.gender];
      if (activeRig) {
        updateMaterialHoverZones(activeRig.holoMaterial, []);
      }
      if (shouldRender) {
        requestRender();
      }
    }

    function syncMarkers() {
      while (triggerMarkerGroup.children.length > 0) {
        triggerMarkerGroup.remove(triggerMarkerGroup.children[0]);
      }
      markerEntries.length = 0;
      markerHitMeshes.length = 0;

      const {
        gender: g,
        showAllPoints: showAll,
        selectedRegionId: regId,
        selectedPointId: ptId,
      } = stateRef.current;

      const activeRig = rigs[g];
      if (activeRig) {
        activeRig.root.updateMatrixWorld(true);
      }

      const snapSurfaceMeshes: THREE.Mesh[] = activeRig
        ? activeRig.skinMeshes
        : [];

      const activeRegion = regId
        ? PAIN_REGIONS.find((r) => r.id === regId) ?? null
        : null;

      // Project soft crimson pain zones directly onto the Holo surface shader
      const activePainUniforms: ActivePainZoneUniform[] =
        activeRegion && activeRig
          ? getSnappedZonesForRegion(activeRegion, g, snapSurfaceMeshes)
          : [];

      if (activeRig) {
        updateMaterialPainZones(activeRig.holoMaterial, activePainUniforms);
        if (hoveredRegionId && hoveredRegionId === regId) {
          hoveredRegionId = null;
          updateMaterialHoverZones(activeRig.holoMaterial, []);
        }
      }

      const highlightedIds = new Set<string>();
      const primaryIds = new Set<string>(
        activeRegion ? activeRegion.primaryTriggerPointIds : [],
      );
      if (activeRegion) {
        for (const p of getTriggerPointsForRegion(activeRegion.id)) {
          highlightedIds.add(p.id);
        }
      }
      if (ptId) {
        highlightedIds.add(ptId);
      }

      // Clean Holo by default: show 0 points unless a region/point is selected or "Show all points" is enabled
      const pointsToRender = showAll
        ? TRIGGER_POINTS
        : highlightedIds.size > 0
          ? TRIGGER_POINTS.filter((tp) => highlightedIds.has(tp.id))
          : [];

      const hasActiveRegion = Boolean(activeRegion);
      const hasActiveSelection = Boolean(activeRegion || ptId);
      const currentLocale = stateRef.current.locale;
      const primaryPrefix = stateRef.current.ui.viewport.hoverPrimaryPrefix;

      for (const tp of pointsToRender) {
        const isSelected = tp.id === ptId;
        const isPrimary = hasActiveRegion && primaryIds.has(tp.id);
        const isDimmed = showAll && hasActiveSelection && !highlightedIds.has(tp.id);
        const localizedTp = localizeTriggerPoint(tp, currentLocale);
        const sidesToRender: ('left' | 'right')[] = tp.bilateral
          ? ['left', 'right']
          : ['left'];

        for (const side of sidesToRender) {
          const basePos = getPointPosition(tp, g, side);
          const dir = getPointSurfaceDir(tp, side);

          const snapped = snapToMeshSurface(
            basePos,
            dir,
            snapSurfaceMeshes,
            0.0045,
          );
          const holder = new THREE.Group();
          holder.position.copy(snapped.pos);

          const coreMesh = new THREE.Mesh(
            markerGeoCore,
            isSelected
              ? amberPinMat
              : isPrimary
                ? goldPinMat
                : isDimmed
                  ? cyanDimPinMat
                  : hasActiveRegion
                    ? cyanSecondaryPinMat
                    : cyanPinMat,
          );
          coreMesh.scale.setScalar(
            isSelected
              ? 1.32
              : isPrimary
                ? 1.16
                : isDimmed
                  ? 0.48
                  : hasActiveRegion
                    ? 0.7
                    : 0.78,
          );
          coreMesh.renderOrder = isSelected
            ? 24
            : isPrimary
              ? 22
              : isDimmed
                ? 17
                : hasActiveRegion
                  ? 19
                  : 20;

          const haloRing = new THREE.Mesh(
            markerGeoRing,
            isSelected ? ringAmberMat : isPrimary ? ringGoldMat : ringCyanMat,
          );
          haloRing.visible = isSelected || isPrimary || (!isDimmed && !hasActiveRegion);
          haloRing.scale.setScalar(
            isSelected ? 1.44 : isPrimary ? 1.22 : 0.8,
          );
          haloRing.renderOrder = isSelected ? 25 : isPrimary ? 23 : 21;
          haloRing.quaternion.copy(camera.quaternion);

          const hitMesh = new THREE.Mesh(markerGeoHit, hitMatInvisible);
          hitMesh.userData.triggerPointId = tp.id;
          hitMesh.userData.triggerSide = side;
          hitMesh.userData.label = isPrimary
            ? `${primaryPrefix} · ${tp.code} · ${localizedTp.localizedMuscleName} (${tp.muscleLatin})`
            : `${tp.code} · ${localizedTp.localizedMuscleName} (${tp.muscleLatin})`;

          const entry: MarkerRuntimeEntry = {
            holder,
            coreMesh,
            haloRing,
            hitMesh,
            surfaceNormal: snapped.normal,
            worldPos: snapped.pos,
            isSelected,
            isPrimary,
            isDimmed,
            isFrontFacing: true,
          };
          hitMesh.userData.entry = entry;

          holder.add(coreMesh);
          holder.add(haloRing);
          holder.add(hitMesh);
          triggerMarkerGroup.add(holder);
          markerEntries.push(entry);
          markerHitMeshes.push(hitMesh);
        }
      }

      requestRender();
    }

    function parseGlbBuffer(buffer: ArrayBuffer): Promise<THREE.Group> {
      return new Promise((resolve, reject) => {
        gltfLoader.parse(
          buffer,
          '',
          (gltf) => resolve(gltf.scene),
          (err) => reject(err),
        );
      });
    }

    function ensureModelLoaded(targetGender: BodyGender) {
      if (rigs[targetGender]) {
        setLoadingState({ active: false, label: '', error: null });
        syncVisibility();
        syncMarkers();
        return;
      }

      if (loadingPromises[targetGender]) return;

      const label =
        targetGender === 'male'
          ? stateRef.current.ui.viewport.loadingMale
          : stateRef.current.ui.viewport.loadingFemale;

      setLoadingState({ active: true, label, error: null });

      loadingPromises[targetGender] = (async () => {
        try {
          const buffer = await loadEmbeddedAnatomyBuffer(targetGender);
          const root = await parseGlbBuffer(buffer);
          if (disposed) return;

          const holoMaterial = createTheArkHoloMaterial(targetGender);
          const fallbackHoloMaterial = createFallbackHoloMaterial();
          const skinMeshes: THREE.Mesh[] = [];
          const holoDepthMeshes: THREE.Mesh[] = [];
          const geometriesToDispose: THREE.BufferGeometry[] = [];

          const rawMeshes: THREE.Mesh[] = [];
          root.traverse((obj) => {
            if ((obj as THREE.Mesh).isMesh) {
              rawMeshes.push(obj as THREE.Mesh);
            }
          });

          for (const mesh of rawMeshes) {
            geometriesToDispose.push(mesh.geometry);

            let isSkin = false;
            let curr: THREE.Object3D | null = mesh;
            while (curr && curr !== root) {
              if (curr.name.toLowerCase().includes('skin')) {
                isSkin = true;
                break;
              }
              curr = curr.parent;
            }

            if (isSkin) {
              mesh.material = holoMaterial;
              mesh.castShadow = false;
              mesh.receiveShadow = false;
              mesh.renderOrder = 5;
              skinMeshes.push(mesh);

              // Sibling depth pre-pass mesh prevents self-overlapping transparency in Holo mode
              const depthMesh = new THREE.Mesh(
                mesh.geometry,
                holoDepthPrepassMat,
              );
              depthMesh.position.copy(mesh.position);
              depthMesh.quaternion.copy(mesh.quaternion);
              depthMesh.scale.copy(mesh.scale);
              depthMesh.renderOrder = 1;
              depthMesh.visible = true;
              mesh.parent?.add(depthMesh);
              holoDepthMeshes.push(depthMesh);
            } else {
              mesh.visible = false;
            }
          }

          const rig: LoadedBodyRig = {
            root,
            skinMeshes,
            holoDepthMeshes,
            holoMaterial,
            fallbackHoloMaterial,
            useFallbackHolo: false,
            dispose: () => {
              geometriesToDispose.forEach((g) => g.dispose());
              holoMaterial.dispose();
              fallbackHoloMaterial.dispose();
            },
          };

          rigs[targetGender] = rig;
          scene.add(root);

          if (!disposed) {
            setLoadingState({ active: false, label: '', error: null });
            syncVisibility();
            syncMarkers();
          }
        } catch (err) {
          delete loadingPromises[targetGender];
          if (!disposed) {
            setLoadingState({
              active: false,
              label: '',
              error: stateRef.current.ui.viewport.webglModelError(
                err instanceof Error ? err.message : 'Load error',
              ),
            });
          }
        }
      })();
    }

    function animateCameraTo(pos: THREE.Vector3, target: THREE.Vector3) {
      activeCamAnim = {
        targetPos: pos.clone(),
        targetLook: target.clone(),
      };
      requestRender();
    }

    sceneApiRef.current = {
      requestRender,
      ensureModelLoaded,
      syncVisibility,
      syncMarkers,
      animateCameraTo,
      getAspect: () => camera.aspect,
    };

    controls.addEventListener('start', () => {
      activeCamAnim = null;
    });
    controls.addEventListener('change', () => {
      requestRender();
    });

    // Touch-safe, occlusion-aware Raycasting
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const activePointers = new Set<number>();
    let wasMultiTouch = false;
    let pointerDownPos = { x: 0, y: 0 };

    const updatePointerNdc = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const getBodyRaycastTargets = (): THREE.Object3D[] => {
      const activeRig = rigs[stateRef.current.gender];
      return activeRig ? activeRig.skinMeshes : [];
    };

    /**
     * Picks the nearest unoccluded front-facing trigger point marker.
     * Prevents rear-side or limb-occluded markers from being hovered or clicked through the body.
     */
    const pickVisibleMarker = (
      bodyHits: THREE.Intersection[],
    ): THREE.Intersection | null => {
      const nearestSkinDist =
        bodyHits.length > 0 ? bodyHits[0].distance : Infinity;
      const markerHits = raycaster.intersectObjects(markerHitMeshes, false);

      let fallbackSecondary: THREE.Intersection | null = null;
      let fallbackDimmed: THREE.Intersection | null = null;
      for (const mh of markerHits) {
        const entry = mh.object.userData.entry as
          | MarkerRuntimeEntry
          | undefined;
        if (!entry || !entry.holder.visible || !entry.isFrontFacing) continue;
        // Marker center must not lie behind the intersected front body skin
        const markerCenterDist = camera.position.distanceTo(entry.worldPos);
        if (markerCenterDist <= nearestSkinDist + 0.025) {
          if (entry.isSelected || entry.isPrimary) {
            return mh;
          }
          if (!entry.isDimmed && !fallbackSecondary) {
            fallbackSecondary = mh;
          } else if (!fallbackDimmed) {
            fallbackDimmed = mh;
          }
        }
      }
      return fallbackSecondary ?? fallbackDimmed;
    };

    const onPointerDown = (e: PointerEvent) => {
      activePointers.add(e.pointerId);
      if (activePointers.size > 1) {
        wasMultiTouch = true;
        return;
      }
      wasMultiTouch = false;
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerCancel = (e: PointerEvent) => {
      activePointers.delete(e.pointerId);
      if (activePointers.size === 0) wasMultiTouch = false;
    };

    const onPointerUp = (e: PointerEvent) => {
      activePointers.delete(e.pointerId);
      if (wasMultiTouch) {
        if (activePointers.size === 0) wasMultiTouch = false;
        return;
      }

      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      const maxTapDistSq = e.pointerType === 'touch' ? 121 : 49;
      if (dx * dx + dy * dy > maxTapDistSq) return;

      updatePointerNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNdc, camera);

      const targets = getBodyRaycastTargets();
      const bodyHits =
        targets.length > 0 ? raycaster.intersectObjects(targets, false) : [];

      const visibleMarkerHit = pickVisibleMarker(bodyHits);
      if (visibleMarkerHit) {
        const hitObj = visibleMarkerHit.object;
        const pointId = hitObj.userData.triggerPointId as string | undefined;
        const side = (hitObj.userData.triggerSide as 'left' | 'right') || 'left';
        if (pointId) {
          callbacksRef.current.onSelectPoint(pointId, side);
          return;
        }
      }

      if (bodyHits.length > 0) {
        const hit = bodyHits[0];
        if (hit.face) {
          _hitNormal
            .copy(hit.face.normal)
            .transformDirection(hit.object.matrixWorld)
            .normalize();
        } else {
          _hitNormal.set(0, 0, 1);
        }
        const region = findClosestPainRegion(
          hit.point,
          _hitNormal,
          stateRef.current.gender,
        );
        if (region) {
          clearHoveredZone(false);
          callbacksRef.current.onSelectRegion(region.id);
        }
      }
    };

    let lastHoverRaycast = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastHoverRaycast < 60) return;
      lastHoverRaycast = now;

      updatePointerNdc(e.clientX, e.clientY);
      raycaster.setFromCamera(pointerNdc, camera);

      const targets = getBodyRaycastTargets();
      const bodyHits =
        targets.length > 0 ? raycaster.intersectObjects(targets, false) : [];

      const visibleMarkerHit = pickVisibleMarker(bodyHits);
      if (visibleMarkerHit) {
        const lbl = visibleMarkerHit.object.userData.label as
          | string
          | undefined;
        renderer.domElement.style.cursor = 'pointer';
        clearHoveredZone(true);
        setHoverLabel(lbl ?? null);
        return;
      }

      if (bodyHits.length > 0) {
        const hit = bodyHits[0];
        if (hit.face) {
          _hitNormal
            .copy(hit.face.normal)
            .transformDirection(hit.object.matrixWorld)
            .normalize();
        } else {
          _hitNormal.set(0, 0, 1);
        }
        const g = stateRef.current.gender;
        const region = findClosestPainRegion(hit.point, _hitNormal, g);
        renderer.domElement.style.cursor = 'pointer';
        if (region) {
          const locRegion = localizeRegion(region, stateRef.current.locale);
          setHoverLabel(
            `${stateRef.current.ui.viewport.legendPainZone}: ${locRegion.localizedTitle}`,
          );
          if (region.id === stateRef.current.selectedRegionId) {
            clearHoveredZone(true);
          } else if (hoveredRegionId !== region.id) {
            hoveredRegionId = region.id;
            const activeRig = rigs[g];
            if (activeRig) {
              const hoverUniforms = getSnappedZonesForRegion(
                region,
                g,
                activeRig.skinMeshes,
              );
              updateMaterialHoverZones(activeRig.holoMaterial, hoverUniforms);
              requestRender();
            }
          }
        } else {
          clearHoveredZone(true);
          setHoverLabel(null);
        }
        return;
      }

      clearHoveredZone(true);
      renderer.domElement.style.cursor = 'grab';
      setHoverLabel(null);
    };

    const onPointerLeave = () => {
      clearHoveredZone(true);
      renderer.domElement.style.cursor = 'grab';
      setHoverLabel(null);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerCancel);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    const handleResize = () => {
      if (!container || disposed) return;
      const { width: w, height: h } = getViewportSize();
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      requestRender();
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    window.visualViewport?.addEventListener('resize', handleResize);
    const postLayoutRaf = requestAnimationFrame(handleResize);

    // Watchdog: surfaces a concise diagnostic banner ONLY if WebGL fails to produce a valid frame
    const healthWatchdog = window.setTimeout(() => {
      if (disposed) return;
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width < 40 || rect.height < 40) {
        setDiagnosticIssue(
          stateRef.current.ui.viewport.webglInvalidSize(
            Math.round(rect.width),
            Math.round(rect.height),
            glVersionLabel,
          ),
        );
      } else if (framesRendered === 0) {
        setDiagnosticIssue(
          stateRef.current.ui.viewport.webglRenderError(
            `${Math.round(rect.width)}×${Math.round(rect.height)} px`,
            glVersionLabel,
            gpuLabel,
          ),
        );
      }
    }, 2400);

    ensureModelLoaded(stateRef.current.gender);
    requestRender();

    return () => {
      disposed = true;
      clearTimeout(healthWatchdog);
      cancelAnimationFrame(postLayoutRaf);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      window.visualViewport?.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerCancel);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener(
        'webglcontextlost',
        handleContextLost,
      );
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        handleContextRestored,
      );
      controls.dispose();
      rigs.male?.dispose();
      rigs.female?.dispose();
      holoDepthPrepassMat.dispose();
      scannerFloorTex.dispose();
      pedestalGeo.dispose();
      pedestalMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      markerGeoCore.dispose();
      markerGeoHit.dispose();
      markerGeoRing.dispose();
      hitMatInvisible.dispose();
      cyanPinMat.dispose();
      cyanSecondaryPinMat.dispose();
      cyanDimPinMat.dispose();
      goldPinMat.dispose();
      amberPinMat.dispose();
      ringCyanMat.dispose();
      ringGoldMat.dispose();
      ringAmberMat.dispose();
      cyanBackPinMat.dispose();
      goldBackPinMat.dispose();
      amberBackPinMat.dispose();
      envTexture?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneApiRef.current = null;
    };
  }, []);

  useEffect(() => {
    sceneApiRef.current?.ensureModelLoaded(gender);
  }, [gender]);

  useEffect(() => {
    setHoverLabel(null);
    sceneApiRef.current?.syncMarkers();
  }, [selectedRegionId, selectedPointId, showAllPoints, locale]);

  useEffect(() => {
    if (!selectedRegionId) return;
    const region = PAIN_REGIONS.find((r) => r.id === selectedRegionId);
    if (!region) return;
    const focus =
      gender === 'male' ? region.cameraFocusMale : region.cameraFocusFemale;
    const aspect = sceneApiRef.current?.getAspect() ?? 1.2;
    const isPortrait = aspect < 0.85;
    const yOffset = isPortrait ? -0.1 : 0;
    sceneApiRef.current?.animateCameraTo(
      new THREE.Vector3(
        focus.position.x * (isPortrait ? 1.12 : 1),
        focus.position.y + yOffset,
        focus.position.z * (isPortrait ? 1.12 : 1),
      ),
      new THREE.Vector3(
        focus.target.x,
        focus.target.y + yOffset,
        focus.target.z,
      ),
    );
  }, [selectedRegionId, gender]);

  useEffect(() => {
    if (!cameraPresetRequest) return;
    const aspect = sceneApiRef.current?.getAspect() ?? 1.2;
    const cam = getCameraForPreset(cameraPresetRequest.preset, gender, aspect);
    sceneApiRef.current?.animateCameraTo(cam.pos, cam.target);
  }, [cameraPresetRequest, gender]);

  return (
    <div className="absolute inset-0 select-none overflow-hidden bg-[#050A14]">
      <div ref={mountRef} className="absolute inset-0 h-full w-full" />

      {/* Subtle Hover Anatomical Label (Desktop) */}
      {hoverLabel && !loadingState.active && (
        <div className="ark-panel ark-brackets pointer-events-none absolute top-4 left-4 z-10 hidden rounded-lg px-3.5 py-2 text-xs font-medium text-[#E8F8FF] lg:block">
          {hoverLabel}
        </div>
      )}

      {/* Brief Initialization Overlay while decoding embedded GLB */}
      {loadingState.active && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#050A14]/92 p-6 text-center">
          <div className="ark-panel ark-brackets w-full max-w-xs space-y-2.5 rounded-xl p-5">
            <p className="font-display text-sm font-semibold text-[#F0F7FF]">
              {loadingState.label}
            </p>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#38E8FF]/15">
              <div className="ark-glow-cyan h-full w-2/3 rounded-full bg-[#38E8FF]" />
            </div>
            <p className="text-xs text-[#A9C2DB]">
              {ui.viewport.embeddedOfflineHint}
            </p>
          </div>
        </div>
      )}

      {/* Error Banner or Conditional WebGL Diagnostic Card (hidden when healthy) */}
      {(loadingState.error || diagnosticIssue) && (
        <div className="absolute top-[72px] left-1/2 z-20 flex w-[92vw] max-w-md -translate-x-1/2 items-center justify-between gap-3 rounded-lg border border-[#FF4D6D]/50 bg-[#1A0D18] px-4 py-2.5 text-xs text-[#FFD4DE] shadow-[0_0_24px_rgba(255,77,109,0.28)] lg:top-4">
          <span className="leading-snug">
            {loadingState.error || diagnosticIssue}
          </span>
          <button
            type="button"
            onClick={() => {
              if (loadingState.error) {
                sceneApiRef.current?.ensureModelLoaded(gender);
              } else {
                window.location.reload();
              }
            }}
            className="rounded-md bg-[#FF4D6D]/25 px-2.5 py-1 font-semibold text-white hover:bg-[#FF4D6D]/40 whitespace-nowrap shrink-0"
          >
            {ui.viewport.reloadBtn}
          </button>
        </div>
      )}

      {/* WebGL Context Lost Fallback */}
      {contextLost && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#050A14] p-6 text-center">
          <p className="font-display text-base font-semibold text-white">
            {ui.viewport.contextLostTitle}
          </p>
          <p className="mt-1 max-w-sm text-xs text-[#A9C2DB]">
            {ui.viewport.contextLostDesc}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="ark-glow-cyan mt-4 rounded-lg bg-[#38E8FF] px-4 py-2 text-xs font-semibold text-[#04101D]"
          >
            {ui.viewport.contextLostBtn}
          </button>
        </div>
      )}
    </div>
  );
}
