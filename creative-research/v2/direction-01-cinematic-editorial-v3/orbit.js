// The canvas sits behind the entire document. The original CSS sun is the fallback.
(() => {
  'use strict';
  const canvas = document.querySelector('#orbit');
  const root = document.documentElement;
  const compact = matchMedia('(max-width: 740px), (max-aspect-ratio: 4/5)');
  if (!window.OrbitLib) return;
  const THREE = window.OrbitLib;
  const { gsap, ScrollTrigger } = THREE;
  gsap.registerPlugin(ScrollTrigger);

  function makeSun() {
    // A warm, backlit surface with slowly moving bands and a bright grazing edge.
    const material = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 } },
      vertexShader: `
        varying vec3 normalView;
        varying vec3 surface;
        void main() {
          normalView = normalMatrix * normal;
          surface = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,
      fragmentShader: `
        varying vec3 normalView;
        varying vec3 surface;
        uniform float time;
        void main() {
          vec3 n = normalize(normalView);
          float t = time * .18;
          float curve = sin(surface.x * 5. + t) + cos(surface.z * 6. - t);
          float silk = .018 * sin(28. * surface.y + 2. * curve + t);
          silk += .009 * sin(63. * surface.y + 5. * curve - t);
          float light = smoothstep(-1., .96, dot(n, normalize(vec3(-.34, .87, .17))) + silk);
          vec3 copper = vec3(.16,.045,.018);
          vec3 fire = vec3(.82,.32,.07);
          vec3 gold = vec3(1.,.76,.43);
          vec3 color = mix(copper, fire, smoothstep(.0,.66,light));
          color = mix(color, gold, smoothstep(.48,1.,light));
          color += vec3(.9,.51,.19) * pow(1. - max(n.z,0.), 4.);
          gl_FragColor = vec4(color, 1.);
        }`
    });
    return new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), material);
  }

  function makeGlow() {
    return new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        varying vec2 coord;
        void main(){
          coord = uv * 2. - 1.;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,
      fragmentShader: `
        varying vec2 coord;
        void main() {
          float glow = pow(max(0., 1. - length(coord)), 3.6);
          gl_FragColor = vec4(1., .46, .14, glow * .82);
        }`
    }));
  }

  function makeDust() {
    const positions = [];
    const count = compact.matches ? 115 : 320;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.12 + Math.random() ** 2 * 1.8;
      positions.push(r * Math.cos(a), r * Math.sin(a) * .76, Math.random() * 1.6 - .8);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return new THREE.Points(geometry, new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { time: { value: 0 }, density: { value: 1 } },
      vertexShader: `
        uniform float time;
        uniform float density;
        varying float spark;
        void main() {
          vec3 p = position;
          float phase = p.z * 20. + time * .58;
          p.y += .05 * sin(phase);
          spark = .38 + .28 * sin(phase);
          gl_PointSize = density * (1.6 + 2. * spark);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
        }`,
      fragmentShader: `
        varying float spark;
        void main() {
          float point = 1. - smoothstep(.04, .5, length(gl_PointCoord - .5));
          gl_FragColor = vec4(1., .73, .4, point * spark);
        }`
    }));
  }

  function makeRings() {
    const metal = new THREE.MeshStandardMaterial({
      color: 0xffbc60, metalness: .62, roughness: .29, emissive: 0x542508
    });
    const bead = new THREE.SphereGeometry(1, 24, 16);
    return [1, 1.16, 1.32].map((radius, index) => {
      const hoop = new THREE.Group();
      const torus = new THREE.TorusGeometry(radius, .009 - index * .0015, 10, 180);
      hoop.add(new THREE.Mesh(torus, metal));
      const satellite = new THREE.Mesh(bead, metal);
      satellite.position.x = radius;
      satellite.scale.setScalar([.054, .036, .025][index]);
      hoop.add(satellite);
      return hoop;
    });
  }

  function createOrbit(context) {
    const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, .1, 60);
    camera.position.z = 8;
    const orbit = new THREE.Group();
    const sun = makeSun();
    const glow = makeGlow();
    const rings = makeRings();
    const dust = makeDust();
    orbit.add(sun, glow, dust, ...rings);
    scene.add(orbit, new THREE.HemisphereLight(0xffecc1, 0x82431b, 1.85));
    const key = new THREE.DirectionalLight(0xffe9bd, 3.5);
    key.position.set(-3, 4, 3);
    const rim = new THREE.DirectionalLight(0xffae5d, 3.2);
    rim.position.set(4, -1, -2);
    scene.add(key, rim);

    const pose = {};
    const path = gsap.timeline({paused: true});
    const pointer = { x: 0, y: 0 };
    const entrance = { progress: 0 };
    let width, height, worldPerPixel;

    // Measure once per layout change. Keyframes use document scroll offsets, so
    // filtering the archive or resizing a phone preserves the section alignment.
    function layout() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const narrow = compact.matches;
      const density = Math.min(devicePixelRatio, narrow ? 1.15 : 1.5, 1900 / width);
      renderer.setPixelRatio(density);
      renderer.setSize(width, height, false);
      dust.material.uniforms.density.value = density;
      camera.aspect = width / height;
      worldPerPixel = 2 * camera.position.z * Math.tan(camera.fov * Math.PI / 360) / height;

      const box = selector => document.querySelector(selector).getBoundingClientRect();
      const hero = box('#home');
      const size = document.querySelector('.sun').offsetWidth;
      const works = box('#works');
      const feature = box('.features');
      const firstCard = document.querySelector('.feature');
      const gap = parseFloat(getComputedStyle(firstCard.parentElement).gap) / 2;
      const archive = box('#archive');
      const about = box('#about');
      const portrait = box('#about img');
      const end = document.documentElement.scrollHeight - height;
      const offset = rect => rect.top + scrollY;
      const island = Math.min(width, height);
      const anchor = offset(feature) + (narrow ? firstCard.offsetHeight + gap : feature.height * .5);
      const crossing = offset(works);
      const workX = narrow ? width / 2 : feature.left + firstCard.offsetWidth + gap;
      const workY = Math.min(anchor - crossing, height * .86);
      const archiveStart = offset(archive) - height * .04;
      const archiveEnd = offset(about) - height * .78;
      const aboutCenter = offset(portrait) + portrait.height * .45 - height * .48;
      const archiveX = narrow ? width * .96 : archive.left + archive.width * .17;
      const archiveY = narrow ? height * .47 : Math.max(height * .61, 330);
      const archiveRadius = narrow ? width * .15 : Math.min(archive.width * .12, height * .2);
      path.clear();
      let last = 0;
      function frame(position, x, y, radius, core, twist, spread, tilt, ease = 'sine.inOut') {
        const next = { x, y, radius, core, twist, spread, tilt };
        if (!position) Object.assign(pose, next);
        else {
          const at = Math.max(last + .01, position);
          path.to(pose, { ...next, duration: at - last, ease }, last);
          last = at;
        }
      }
      frame(0, width / 2, hero.height * (narrow ? .38 : .49), size * (narrow ? .43 : .49), .93, 0, 0, 0);
      frame(offset(works) * .53, width * .68, height * .48, island * .2, .62, 1.25, .2, .65);
      frame(crossing, workX, workY, gap * 1.16, .43, 3.1, .3, 1.15);
      if (narrow) {
        // Track the horizontal gap as both cards move up the viewport.
        const travel = Math.min(workY * .62, works.height * .48);
        frame(crossing + travel, workX, workY - travel, gap * 1.12, .45, 4, .22, .85, 'none');
        frame(offset(archive), archive.right - width * .12, 94, width * .095, .55, 4.8, .42, .55);
      } else {
        frame(archiveStart, archiveX, archiveY, archiveRadius, .42, 4.8, .62, .55);
      }
      if (archiveEnd > archiveStart + 1) {
        frame(archiveEnd, archiveX, archiveY, archiveRadius, .32, 7.9, .93, 1.4);
      }
      frame(aboutCenter, portrait.right - portrait.width * .04, height * .32,
        portrait.width * .18, .64, 9.5, .24, .45);
      frame(end, narrow ? width / 2 : about.right - about.width * .2,
        height * (narrow ? .29 : .54), island * .165, .88, 12.5, .02, .06);
      path.invalidate();
      path.progress(Math.min(1, scrollY / end));
    }

    let elapsed = 0;
    let lastDraw = 0;
    function draw(time) {
      if (time - lastDraw < (compact.matches ? 1 / 32 : 1 / 62)) return;
      elapsed += Math.min(.075, time - lastDraw);
      lastDraw = time;
      const { x, y, radius, core, twist, spread, tilt } = pose;
      const appear = entrance.progress;
      const parallax = radius * .042;
      camera.setViewOffset(width, height, width / 2 - x - pointer.x * parallax,
        height / 2 - y - pointer.y * parallax, width, height);
      orbit.scale.setScalar(worldPerPixel * radius * (.78 + .22 * appear));
      sun.scale.setScalar(core);
      sun.rotation.y = twist * .4;
      sun.material.uniforms.time.value = elapsed;
      glow.scale.setScalar(2.1 + core);
      dust.material.uniforms.time.value = elapsed;
      dust.rotation.z = elapsed * .012 + twist * .17;
      dust.rotation.x = pointer.y * .12;
      rings.forEach((ring, i) => {
        const direction = i === 1 ? -1 : 1;
        const wave = Math.sin(elapsed * .18 + i * 2);
        ring.rotation.set(
          [.14, .68, 1.12][i] + twist * .39 * direction + pointer.y * .1 + wave * .055,
          [-.16, .35, -.39][i] + tilt * direction + pointer.x * .14 + (1 - appear) * 1.35,
          [2.2, .5, 3.4][i] + direction * (elapsed * .085 + twist + (1 - appear) * 1.9)
        );
        ring.position.set((i - 1) * spread * .58, (1 - i) * spread * .68, 0);
      });
      renderer.render(scene, camera);
    }

    function follow(event) {
      if (event.pointerType !== 'mouse') return;
      gsap.to(pointer, { x: event.clientX / width * 2 - 1, y: event.clientY / height * 2 - 1,
        duration: 1.4, ease: 'power2.out', overwrite: true });
    }
    function tiltCard(event) {
      if (event.pointerType !== 'mouse') return;
      const card = event.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      gsap.to(card, { rotationX: -y * 8, rotationY: x * 9, duration: .85, overwrite: 'auto' });
    }
    function resetCard(event) {
      gsap.to(event.currentTarget, { rotationX: 0, rotationY: 0, duration: 1.2, overwrite: 'auto' });
    }
    const cards = document.querySelectorAll('.feature');
    const resize = new ResizeObserver(() => ScrollTrigger.refresh());
    const dialog = document.querySelector('#project');
    const modalState = new MutationObserver(updatePlayback);
    let trigger;
    function updatePlayback() {
      if (document.hidden || dialog.open || !trigger) gsap.ticker.remove(draw);
      else gsap.ticker.add(draw);
    }
    function start() {
      root.classList.add('has-orbit');
      layout();
      trigger = ScrollTrigger.create({
        start: 0, end: 'max', animation: path, scrub: .85,
        onRefreshInit: layout
      });
      resize.observe(document.querySelector('main'));
      modalState.observe(dialog, {attributes: true, attributeFilter: ['open']});
      document.addEventListener('visibilitychange', updatePlayback);
      document.addEventListener('pointermove', follow, {passive: true});
      cards.forEach(card => {
        card.addEventListener('pointermove', tiltCard);
        card.addEventListener('pointerleave', resetCard);
      });
      gsap.fromTo(entrance, {progress: 0}, {progress: 1, duration: 2.5, ease: 'power2.out'});
      updatePlayback();
    }
    function stop() {
      root.classList.remove('has-orbit');
      gsap.ticker.remove(draw);
      resize.disconnect();
      modalState.disconnect();
      trigger?.kill(false, true);
      trigger = null;
      document.removeEventListener('visibilitychange', updatePlayback);
      document.removeEventListener('pointermove', follow);
      gsap.killTweensOf([pointer, entrance]);
      cards.forEach(card => {
        card.removeEventListener('pointermove', tiltCard);
        card.removeEventListener('pointerleave', resetCard);
        gsap.killTweensOf(card);
        gsap.set(card, {clearProps: 'transform'});
      });
    }
    return {start, stop};
  }

  let orbit;
  function syncMotion() {
    if (root.classList.contains('rm')) {
      orbit?.stop();
      return;
    }
    if (!orbit) {
      const context = canvas.getContext('webgl2', {alpha: true, antialias: true});
      if (!context) return;
      orbit = createOrbit(context);
    }
    orbit.start();
  }
  canvas.addEventListener('webglcontextlost', () => orbit?.stop());
  canvas.addEventListener('webglcontextrestored', syncMotion);
  window.addEventListener('portfolio-motion', syncMotion);
  syncMotion();
})();
