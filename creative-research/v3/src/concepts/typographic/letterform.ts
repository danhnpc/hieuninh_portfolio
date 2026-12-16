import * as THREE from 'three';

export interface Letterform {
  update(progress: number): void;
  dispose(): void;
}

export function mountLetterform(stage: HTMLElement, surface: HTMLElement): Letterform | undefined {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch {
    stage.dataset.typeFallback = '';
    return;
  }

  const small = matchMedia('(max-width: 48rem)').matches;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-2, 2, 2, -2, .1, 24);
  camera.position.set(0, 0, 8);
  const drawing = new THREE.Shape();
  drawing.moveTo(-1.12, -1.35);
  drawing.lineTo(-.42, -1.35);
  drawing.lineTo(-.42, -.3);
  drawing.lineTo(.42, -.3);
  drawing.lineTo(.42, -1.35);
  drawing.lineTo(1.12, -1.35);
  drawing.lineTo(1.12, 1.35);
  drawing.lineTo(.42, 1.35);
  drawing.lineTo(.42, .34);
  drawing.lineTo(-.42, .34);
  drawing.lineTo(-.42, 1.35);
  drawing.lineTo(-1.12, 1.35);
  drawing.closePath();

  const metal = new THREE.ExtrudeGeometry(drawing, {
    depth: small ? .36 : .62, bevelEnabled: true, bevelSize: .035, bevelThickness: .035, bevelSegments: small ? 1 : 2,
  });
  metal.center();
  const face = new THREE.MeshStandardMaterial({ color: 0xc83a2b, roughness: .6 });
  const edge = new THREE.MeshStandardMaterial({ color: 0x5c2520, roughness: .75 });
  const letter = new THREE.Mesh(metal, [face, edge]);
  scene.add(letter, new THREE.HemisphereLight(0xfff3e3, 0x8a3630, 2.05));
  const lamp = new THREE.DirectionalLight(0xffead4, 2.3);
  lamp.position.set(-3, 4, 5);
  scene.add(lamp);
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.25 : 1.6));
  surface.append(renderer.domElement);

  const controller = new AbortController();
  const { signal } = controller;
  let progress = 0;
  let pointer = 0;
  let frame = 0;
  let visible = false;
  let disposed = false;

  function schedule() {
    if (disposed || !visible || document.hidden || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (disposed || !visible || document.hidden) return;
      letter.rotation.set(.08 - progress * .15, -1.02 + progress * .82 + pointer, -.22 + progress * .16);
      letter.position.y = -.36 + progress * .36;
      renderer.render(scene, camera);
      stage.dataset.typeRendered = '';
    });
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    schedule();
  });
  intersection.observe(stage);

  const size = new ResizeObserver(([entry]) => {
    if (!entry) return;
    const { width, height } = entry.contentRect;
    if (width < 1 || height < 1) return;
    const aspect = width / height;
    const vertical = Math.max(1.9, 1.48 / aspect);
    camera.left = -vertical * aspect;
    camera.right = vertical * aspect;
    camera.top = vertical;
    camera.bottom = -vertical;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    schedule();
  });
  size.observe(surface);

  function dispose() {
    if (disposed) return;
    disposed = true;
    controller.abort();
    intersection.disconnect();
    size.disconnect();
    cancelAnimationFrame(frame);
    metal.dispose();
    face.dispose();
    edge.dispose();
    renderer.dispose();
    renderer.domElement.remove();
    delete stage.dataset.typeRendered;
  }

  renderer.domElement.addEventListener('webglcontextlost', () => {
    stage.dataset.typeFallback = '';
    dispose();
  }, { signal });
  if (!small && matchMedia('(pointer: fine)').matches) {
    stage.addEventListener('pointermove', (event) => {
      const box = stage.getBoundingClientRect();
      if (!box.width) return;
      pointer = ((event.clientX - box.left) / box.width - .5) * .2;
      schedule();
    }, { signal, passive: true });
    stage.addEventListener('pointerleave', () => { pointer = 0; schedule(); }, { signal });
  }
  document.addEventListener('visibilitychange', schedule, { signal });
  return {
    update(next) { progress = next; schedule(); },
    dispose,
  };
}
