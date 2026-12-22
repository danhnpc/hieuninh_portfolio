// Rebuild from this folder with the existing V3 workspace dependencies:
// ../../v3/node_modules/.bin/rolldown.cmd vendor-entry.mjs -f iife -n ForestLib -m -o vendor.js
export {
  AdditiveBlending, BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, DoubleSide,
  DynamicDrawUsage, Group, IcosahedronGeometry, InstancedMesh, Mesh, Object3D, PerspectiveCamera,
  PlaneGeometry, Points, Scene, ShaderMaterial, Vector3, WebGLRenderer
} from '../../v3/node_modules/three/build/three.module.js';
export { gsap } from '../../v3/node_modules/gsap/index.js';
export { ScrollTrigger } from '../../v3/node_modules/gsap/ScrollTrigger.js';
