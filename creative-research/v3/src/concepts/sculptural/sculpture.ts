import * as THREE from 'three';

export interface Sculpture {
  setProgress(progress: number): void;
  dispose(): void;
}

function arch<T extends THREE.Path>(path: T, width: number, height: number): T {
  const x = width / 2;
  const y = height / 2;
  const crown = height * .34;
  const spring = y - crown;
  const foot = width * .08;
  const k = .55228;
  path.moveTo(-x + foot, -y);
  path.lineTo(x - foot, -y);
  path.quadraticCurveTo(x, -y, x, -y + foot);
  path.lineTo(x, spring);
  path.bezierCurveTo(x, spring + crown * k, x * k, y, 0, y);
  path.bezierCurveTo(-x * k, y, -x, spring + crown * k, -x, spring);
  path.lineTo(-x, -y + foot);
  path.quadraticCurveTo(-x, -y, -x + foot, -y);
  return path;
}

export async function createSculpture(host: HTMLElement): Promise<Sculpture | undefined> {
  const image = host.querySelector('img');
  const mount = host.querySelector<HTMLElement>('[data-sculpture-canvas]');
  if (!image || !mount) return;

  const showFallback = () => {
    host.removeAttribute('data-sculpture-ready');
    host.setAttribute('data-sculpture-fallback', '');
  };

  try {
    await image.decode();
  } catch {
    showFallback();
    return;
  }

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 670px)').matches;
  const pointer = matchMedia('(pointer: fine)');
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!context) {
    showFallback();
    return;
  }

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  } catch {
    showFallback();
    return;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio, compact ? 1.35 : 1.55));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;

  const listener = new AbortController();
  const { signal } = listener;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-2, 2, 2, -2, .1, 24);
  camera.position.set(0, .1, 7);
  camera.lookAt(0, 0, 0);

  const assembly = new THREE.Group();
  const face = new THREE.Group();
  scene.add(assembly);
  assembly.add(face);

  const textures = new Set<THREE.Texture>();
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const segments = compact ? 14 : 25;

  const bronze = new THREE.MeshStandardMaterial({ color: '#986748', metalness: .44, roughness: .43 });
  const highlight = new THREE.MeshStandardMaterial({ color: '#d7a46d', metalness: .51, roughness: .29 });
  const shadowBronze = new THREE.MeshStandardMaterial({ color: '#4c3225', metalness: .35, roughness: .63 });
  const recess = new THREE.MeshStandardMaterial({ color: '#594130', metalness: .26, roughness: .58 });

  const grain = document.createElement('canvas');
  grain.width = 96;
  grain.height = 96;
  const grainContext = grain.getContext('2d');
  if (grainContext && !compact) {
    const pixels = grainContext.createImageData(96, 96);
    let seed = 7829;
    for (let y = 0; y < 96; y++) {
      for (let x = 0; x < 96; x++) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const value = 151 + (seed >>> 27) * 2 + Math.round(10 * Math.sin(x * 2.5));
        const offset = 4 * (y * 96 + x);
        pixels.data.set([value, value, value, 255], offset);
      }
    }
    grainContext.putImageData(pixels, 0, 0);
    const map = new THREE.CanvasTexture(grain);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(2.6, 1.7);
    bronze.roughnessMap = map;
    shadowBronze.roughnessMap = map;
    textures.add(map);
  }

  function mountArch(width: number, height: number, depth: number, bevel: number, material: THREE.Material,
    z: number, parent: THREE.Group, opening?: [number, number]) {
    const shape = arch(new THREE.Shape(), width, height);
    if (opening) shape.holes.push(arch(new THREE.Path(), ...opening));
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: bevel > 0,
      bevelSegments: compact ? 1 : 3,
      bevelSize: bevel,
      bevelThickness: bevel,
      curveSegments: segments,
      steps: 1,
    });
    geometries.add(geometry);
    materials.add(material);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.z = z;
    parent.add(mesh);
    return mesh;
  }

  const backing = mountArch(2.83, 3.66, .28, .065, shadowBronze, -.4, assembly);
  mountArch(2.77, 3.62, .13, .055, bronze, -.02, face, [2.27, 3.13]);
  mountArch(2.66, 3.51, .022, .01, highlight, .133, face, [2.61, 3.46]);
  mountArch(2.35, 3.22, .046, .028, recess, .065, face, [2.19, 3.06]);
  mountArch(2.27, 3.14, .013, .009, highlight, .142, face, [2.218, 3.087]);

  const photoWidth = 2.21;
  const photoHeight = 3.09;
  const photoShape = arch(new THREE.Shape(), photoWidth, photoHeight);
  const photoGeometry = new THREE.ShapeGeometry(photoShape, segments);
  const position = photoGeometry.getAttribute('position');
  const uv = photoGeometry.getAttribute('uv');
  const horizontalCrop = (photoWidth / photoHeight) / (image.naturalWidth / image.naturalHeight);
  for (let index = 0; index < position.count; index++) {
    uv.setXY(index, .51 + position.getX(index) * horizontalCrop * .9 / photoWidth, .55 + position.getY(index) * .9 / photoHeight);
  }
  const photo = new THREE.Texture(image);
  photo.colorSpace = THREE.SRGBColorSpace;
  photo.needsUpdate = true;
  photo.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), compact ? 2 : 4);
  const print = new THREE.MeshBasicMaterial({ map: photo, color: '#f3dfc2', toneMapped: false });
  const printMesh = new THREE.Mesh(photoGeometry, print);
  printMesh.position.z = .115;
  face.add(printMesh);
  textures.add(photo);
  geometries.add(photoGeometry);
  materials.add(print);

  const fill = new THREE.HemisphereLight('#ffdfbd', '#4f3228', 1.38);
  const main = new THREE.DirectionalLight('#ffd9a1', 3.1);
  main.position.set(-3, 4, 5);
  const edge = new THREE.DirectionalLight('#facea0', 2.3);
  edge.position.set(4, -.8, 1.75);
  const backlight = new THREE.DirectionalLight('#fff4d7', 1.1);
  backlight.position.set(3, 1, -4);
  scene.add(fill, main, edge, backlight);

  let visible = false;
  let frame = 0;
  let progress = 1;
  let pointerX = 0;
  let pointerY = 0;
  let disposed = false;
  let suspended = false;

  function schedule() {
    if (frame || !visible || disposed || suspended || document.hidden) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!visible || disposed || suspended || document.hidden) return;
      const phase = motion.matches ? 1 : progress;
      const angle = phase < .72 ? (1 - phase / .72) * .63 : (phase - .72) * .94;
      assembly.rotation.set(-.09 + .11 * phase + pointerY * .09, -.21 + angle + pointerX * .16, -.13 + phase * .073);
      face.position.set(0, 0, phase < .67 ? (1 - phase / .67) * .11 : (phase - .67) * .7);
      backing.position.x = -.08 + phase * .14;
      backing.rotation.z = .05 + phase * .02;
      try {
        renderer.render(scene, camera);
        host.setAttribute('data-sculpture-ready', '');
      } catch {
        dispose();
        showFallback();
      }
    });
  }

  function resize() {
    if (!mount) return;
    const { clientWidth: width, clientHeight: height } = mount;
    if (!width || !height) return;
    const vertical = Math.max(compact ? 4.95 : 4.72, 3.47 * height / width);
    const horizontal = vertical * width / height;
    camera.left = -horizontal / 2;
    camera.right = horizontal / 2;
    camera.top = vertical / 2;
    camera.bottom = -vertical / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    schedule();
  }

  const viewport = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    schedule();
  });
  const dimensions = new ResizeObserver(resize);
  const interactionArea = host.closest('[data-identity-stage]') ?? host;

  function resetPointer() {
    pointerX = 0;
    pointerY = 0;
    schedule();
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    listener.abort();
    viewport.disconnect();
    dimensions.disconnect();
    for (const resource of [...textures, ...geometries, ...materials]) resource.dispose();
    renderer.dispose();
    if (!renderer.getContext().isContextLost()) renderer.forceContextLoss();
    canvas.remove();
    host.removeAttribute('data-sculpture-ready');
  }

  canvas.addEventListener('webglcontextlost', () => {
    dispose();
    showFallback();
  }, { signal });
  interactionArea.addEventListener('pointermove', (event) => {
    if (!(event instanceof PointerEvent) || !pointer.matches || motion.matches || !visible) return;
    pointerX = (event.clientX / innerWidth - .5) * 2;
    pointerY = (event.clientY / innerHeight - .5) * 2;
    schedule();
  }, { passive: true, signal });
  interactionArea.addEventListener('pointerleave', resetPointer, { signal });
  motion.addEventListener('change', resetPointer, { signal });
  document.addEventListener('visibilitychange', schedule, { signal });
  window.addEventListener('pagehide', () => { suspended = true; }, { signal });
  window.addEventListener('pageshow', () => {
    suspended = false;
    schedule();
  }, { signal });

  mount.append(canvas);
  viewport.observe(host);
  dimensions.observe(mount);
  resize();

  return {
    setProgress(value) {
      progress = value;
      schedule();
    },
    dispose,
  };
}
