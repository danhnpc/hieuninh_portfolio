// Rebuild from this folder with the existing V3 workspace dependencies:
// ../../v3/node_modules/.bin/rolldown.cmd vendor-entry.mjs -f iife -n ConstellationLib -m -o vendor.js
export {
  AdditiveBlending, BufferAttribute, BufferGeometry, DynamicDrawUsage, LineSegments,
  OrthographicCamera, Points, Scene, ShaderMaterial, WebGLRenderer
} from '../../v3/node_modules/three/build/three.module.js';
export { gsap } from '../../v3/node_modules/gsap/index.js';
export { ScrollTrigger } from '../../v3/node_modules/gsap/ScrollTrigger.js';
