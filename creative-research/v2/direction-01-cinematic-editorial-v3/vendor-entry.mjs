// Rebuild from this folder with the existing V3 workspace dependencies:
// ../../v3/node_modules/.bin/rolldown.cmd vendor-entry.mjs -f iife -n OrbitLib -m -o vendor.js
export {
  AdditiveBlending, BufferGeometry, Color, DirectionalLight, Float32BufferAttribute,
  Group, HemisphereLight, Mesh, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry,
  Points, Scene, ShaderMaterial, SphereGeometry, TorusGeometry, WebGLRenderer
} from '../../v3/node_modules/three/build/three.module.js';
export { gsap } from '../../v3/node_modules/gsap/index.js';
export { ScrollTrigger } from '../../v3/node_modules/gsap/ScrollTrigger.js';
