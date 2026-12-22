// One seeded cloud. Each point has a stable identity across the five layouts.
(() => {
  'use strict';
  const canvas = document.querySelector('#constellation');
  const mist = document.querySelector('#nebula');
  const compact = matchMedia('(max-width: 740px), (max-aspect-ratio: 4/5)');
  const dialog = document.querySelector('#project');
  const cards = [...document.querySelectorAll('.feature')];
  const tau = Math.PI * 2;
  let seed = 7821;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const bell = () => random() + random() + random() - 1.5;
  const clamp = x => Math.max(0, Math.min(1, x));
  const smooth = x => x * x * (3 - 2 * x);
  const mix = (a, b, t) => a + (b - a) * t;

  // Generate the nebula once at low resolution. Its parallax is independent of the stars.
  function paintNebula() {
    const ctx = mist.getContext('2d');
    const w = mist.width = 540;
    const h = mist.height = 360;
    const pixels = ctx.createImageData(w, h);
    const values = Float32Array.from({length: 65536}, random);
    function noise(x, y) {
      const ix = Math.floor(x);
      const iy = Math.floor(y);
      const index = ix + iy * 256;
      const u = smooth(x - ix);
      const v = smooth(y - iy);
      return mix(mix(values[index & 65535], values[(index + 1) & 65535], u),
        mix(values[(index + 256) & 65535], values[(index + 257) & 65535], u), v);
    }
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const v = y / h;
        const warp = noise(u * 5, v * 4);
        let cloud = 0;
        for (let f = 1; f <= 32; f *= 2) {
          cloud += noise((u * 9 + warp) * f, (v * 6 + warp) * f) / f;
        }
        const belt = v - .83 + u * .7 + (warp - .5) * .48;
        const intensity = Math.pow(clamp(cloud * .68), 3) * Math.exp(-belt * belt * 14);
        const violet = smooth(clamp(u + warp - .45));
        const i = (y * w + x) * 4;
        pixels.data[i] = 12 + violet * 66;
        pixels.data[i + 1] = 60 - violet * 31;
        pixels.data[i + 2] = 132;
        pixels.data[i + 3] = intensity * 176;
      }
    }
    ctx.putImageData(pixels, 0, 0);
  }
  paintNebula();

  // Static fallback for reduced motion, disabled WebGL and graphics context loss.
  function paintStill() {
    const still = document.createElement('canvas');
    still.width = 1440;
    still.height = 1000;
    const pen = still.getContext('2d');
    const nodes = [];
    for (let i = 0; i < 2200; i++) {
      const a = random() * tau;
      const radius = 345 + bell() * 68;
      const x = i < 800 ? 720 + Math.cos(a) * radius : random() * still.width;
      const y = i < 800 ? 470 + Math.sin(a) * radius : random() * still.height;
      pen.fillStyle = i % 3 ? '#acd6ff' : '#ae9bff';
      pen.globalAlpha = random() * .78 + .15;
      pen.beginPath();
      pen.arc(x, y, random() ** 4 * 1.7 + .45, 0, tau);
      pen.fill();
      if (i < 100) nodes.push({x, y});
    }
    pen.strokeStyle = '#aedaff';
    pen.globalAlpha = .24;
    for (const a of nodes) {
      for (const b of nodes) {
        if (b.x > a.x && Math.hypot(b.x-a.x, b.y-a.y) < 95) {
          pen.beginPath();
          pen.moveTo(a.x, a.y);
          pen.lineTo(b.x, b.y);
          pen.stroke();
        }
      }
    }
    mist.after(still);
    return still;
  }
  const still = paintStill();
  const lib = window.ConstellationLib;
  const root = document.documentElement;
  if (!lib) return;
  const { gsap, ScrollTrigger } = lib;
  gsap.registerPlugin(ScrollTrigger);

  // Layout coordinates are CSS pixels, with positive depth towards the viewer.
  // Keep the same stars bright enough to act as anchors for the line network.
  const capacity = 12000;
  const seeds = new Float32Array(capacity * 4);
  for (let i = 0; i < capacity; i++) {
    seeds.set([random(), random(), random(), random()], i * 4);
  }
  const positions = new Float32Array(capacity * 3);
  const shapes = Array.from({length: 5}, () => new Float32Array(capacity * 3));
  const pose = { stage: 0, turn: 0, rise: 0, drift: 0 };
  const pointer = { x: 0, y: 0, active: 0, attraction: 0, flash: 0 };
  const intro = { amount: 0 };
  let width, height, count, anchors, small, screenScale;
  let networkX, networkY, galaxyX, galaxyY, networkSize;
  const path = gsap.timeline({paused: true});

  function formations() {
    const box = selector => document.querySelector(selector).getBoundingClientRect();
    const hero = box('#home');
    const works = box('#works');
    const grid = box('.features');
    const archive = box('#archive');
    const about = box('#about');
    const portrait = box('#about img');
    const offset = rect => scrollY + rect.top;
    const end = document.documentElement.scrollHeight - height;
    const haloSize = document.querySelector('.portrait').offsetWidth * .65;
    const haloY = hero.height * (small ? .37 : .47);
    const split = grid.left + grid.width / 2;
    const top = grid.top - works.top;
    const gap = parseFloat(getComputedStyle(cards[0].parentElement).gap);
    const cardHeight = cards[0].offsetHeight;
    const cardWidth = cards[0].offsetWidth;
    const secondWidth = cards[1].offsetWidth;
    const workTravel = small ? Math.max(0, top + cardHeight * 2 + gap - height + 54) : 0;
    networkX = small ? width * .78 : archive.left + archive.width * .17;
    const heading = box('#archive h2');
    networkY = small ? heading.top - archive.top + heading.height * .39 : Math.max(335, height * .61);
    networkSize = small ? Math.min(44, width * .13) : Math.min(archive.width * .16, height * .236);
    galaxyX = small ? width / 2 : about.right - about.width * .205;
    galaxyY = height * (small ? .29 : .52);
    const galaxySize = small ? Math.min(width * .45, height * .27) : Math.min(about.width * .25, height * .42);
    seed = 5192;
    for (let i = 0; i < count; i++) {
      const j = i * 3;
      const angle = seeds[i*4] * tau;
      const radial = seeds[i*4 + 1];
      const side = i % 2 ? 1 : -1;
      const noise = bell();
      const deep = bell();
      const anchor = i < anchors;
      const loose = anchor || i % 7 === 0;
      const scatter = loose ? .52 : .15;
      // Several tidal streams pass behind the portrait, with a broad outer fringe.
      const r = haloSize * (1 + noise * scatter + .09 * Math.sin(angle * 3 + deep)
        + .055 * Math.cos(angle * 5) + side * .07);
      shapes[0][j] = width / 2 + Math.cos(angle) * r * (small ? .88 : 1.07);
      shapes[0][j+1] = haloY + Math.sin(angle) * r * .91 + Math.cos(angle) * r * .14;
      shapes[0][j+2] = deep * haloSize * .52;

      // Elliptical streams trace both cards, spilling across their shared gap.
      const cw = side < 0 ? cardWidth : secondWidth;
      const cx = small ? split : side < 0 ? grid.left + cw / 2 : grid.right - cw / 2;
      const cy = top + cardHeight / 2 + (small && side > 0 ? cardHeight + gap : 0);
      const edge = 1.13 + noise * .21 + Math.cos(angle * 3) * .075;
      shapes[1][j] = cx + cw * .5 * Math.cos(angle) * edge;
      shapes[1][j+1] = cy + cardHeight * .5 * Math.sin(angle) * edge + deep * 24;
      shapes[1][j+2] = deep * 135;

      const latitude = radial * 2 - 1;
      const ring = Math.sqrt(1 - latitude * latitude);
      const shell = networkSize * (anchor ? 1.04 : .85 + noise * .29);
      shapes[2][j] = Math.cos(angle) * ring * shell;
      shapes[2][j+1] = latitude * shell;
      shapes[2][j+2] = Math.sin(angle) * ring * shell;

      const u = angle / tau;
      const sweep = u * 7.4 + side * .27 + noise * .19;
      shapes[3][j] = portrait.left + portrait.width * (u * 1.72 - .34);
      shapes[3][j+1] = portrait.top - about.top + portrait.height *
        (.45 + .49 * Math.sin(sweep) + noise * scatter * .48);
      shapes[3][j+2] = Math.cos(sweep) * 126 + deep * 69;

      const distance = Math.pow(radial, 1.32);
      const spiral = distance * 7.8 + (i % 3) * tau / 3 + noise * (loose ? 2.4 : .51);
      shapes[4][j] = Math.cos(spiral) * distance * galaxySize;
      shapes[4][j+1] = Math.sin(spiral) * distance * galaxySize;
      shapes[4][j+2] = deep * galaxySize * (.16 - .08 * distance);
    }

    path.clear();
    Object.assign(pose, {stage: 0, turn: 0, rise: 0, drift: 0});
    let last = 0;
    function frame(y, stage, turn, rise = 0, drift = 0) {
      const to = Math.max(last + .01, y);
      path.to(pose, {stage, turn, rise, drift, duration: to - last, ease: 'sine.inOut'}, last);
      last = to;
    }
    frame(offset(works), 1, .1);
    if (workTravel) frame(offset(works) + workTravel, 1, .25, workTravel);
    frame(offset(archive), 2, .46, workTravel);
    const archiveExit = offset(about) - height * .72;
    if (archiveExit > last) frame(archiveExit, 2, 3.6, workTravel, 1);
    frame(offset(about), 3, 4.8, workTravel, 1);
    frame(end, 4, 6.2, workTravel, 1);
    path.invalidate().progress(clamp(scrollY / end));
  }
  // Point sprites and line endpoints use the same projection and pointer field.
  const projection = `
    uniform vec2 resolution;
    uniform vec2 mouse;
    uniform float interaction;
    uniform float pull;
    uniform float light;
    uniform float clock;
    uniform float density;
    uniform float stage;
    uniform float shift;
    varying float glow;
    vec4 projectStar(vec3 p) {
      float unit = min(resolution.x, resolution.y);
      vec2 center = resolution * .5;
      float depth = p.z / unit;
      vec2 pixel = center + (p.xy - center) / (1. - depth * .21);
      pixel += (mouse - center) * interaction * depth * .085;
      vec2 delta = mouse - pixel;
      float gravity = exp(-dot(delta,delta) / (unit * unit * .038)) * interaction;
      pixel += delta * gravity * (.17 + pull * .48);
      glow = gravity * 1.5 + light * (.55 + .45 * sin(length(delta) * .025 - clock * 4.));
      return vec4(pixel / resolution * vec2(2., -2.) + vec2(-1.,1.), 0., 1.);
    }`;

  function makeRenderer(context) {
    const renderer = new lib.WebGLRenderer({canvas, context, alpha: true, antialias: true});
    const scene = new lib.Scene();
    const camera = new lib.OrthographicCamera(-1, 1, 1, -1, 0, 2);
    const uniforms = {
      resolution: {value: [0, 0]}, mouse: {value: [0, 0]},
      interaction: {value: 0}, pull: {value: 0}, light: {value: 0},
      clock: {value: 0}, density: {value: 1}, stage: {value: 0}, shift: {value: 0},
      skyStart: {value: 0}, nodeCount: {value: 0}
    };
    function material(vertexShader, fragmentShader) {
      return new lib.ShaderMaterial({
        uniforms, vertexShader: projection + vertexShader, fragmentShader,
        transparent: true, depthTest: false, depthWrite: false,
        blending: lib.AdditiveBlending
      });
    }
    const stars = new lib.BufferGeometry();
    const coords = new lib.BufferAttribute(positions, 3).setUsage(lib.DynamicDrawUsage);
    stars.setAttribute('position', coords);
    stars.setAttribute('seed', new lib.BufferAttribute(seeds, 4));
    const particles = new lib.Points(stars, material(`
      attribute vec4 seed;
      uniform float skyStart;
      uniform float nodeCount;
      varying vec3 color;
      varying float energy;
      varying float flare;
      void main() {
        bool sky = float(gl_VertexID) >= skyStart;
        bool node = float(gl_VertexID) < nodeCount;
        vec3 p = position;
        if (sky) {
          p.y = mod(p.y - shift * (.035 + seed.z * .17), resolution.y);
        }
        gl_Position = projectStar(p);
        float pulse = sin(clock * (.52 + seed.z) + seed.x * 87.);
        float warm = smoothstep(2.35,3.2,stage);
        vec3 blue = vec3(.37,.72,1.);
        vec3 violet = vec3(.62,.41,1.);
        color = mix(blue, violet, smoothstep(.24,.76,seed.y));
        if (seed.w < .038 + warm * .24) color = vec3(1.,.75,.43);
        if (seed.w > .83) color = vec3(.88,.96,1.);
        float bright = pow(seed.z, 5.);
        float size = sky ? 2.1 + bright * 4. : 2.8 + bright * 3.6;
        flare = 0.;
        energy = sky ? .31 + .42 * bright : .25 + .23 * bright;
        if (node) {
          size = 9. + bright * 14.;
          energy = .85 + .48 * bright;
          flare = smoothstep(.76,.97,seed.z);
          color = mix(color, vec3(1.), .36);
        }
        energy *= (1. + pulse * .26 + glow);
        gl_PointSize = density * size * (1. + pulse * .09 + glow * .19);
      }`, `
      varying vec3 color;
      varying float energy;
      varying float flare;
      void main() {
        vec2 uv = abs(gl_PointCoord * 2. - 1.);
        float d = length(uv);
        float core = exp(-d*d*36.);
        float halo = pow(max(0.,1.-d), 2.6);
        float rays = exp(-min(uv.x,uv.y) * 34.) * max(0.,1.-d) * flare;
        gl_FragColor = vec4(color + core * .24, energy * (core + halo * .54 + rays));
      }`));
    particles.frustumCulled = false;
    scene.add(particles);

    // Restrict neighbor searches to luminous nodes. Reuse the line buffers.
    const segments = new Float32Array(2000 * 6);
    const opacity = new Float32Array(2000 * 2);
    const links = new lib.BufferGeometry();
    links.setAttribute('position', new lib.BufferAttribute(segments, 3).setUsage(lib.DynamicDrawUsage));
    links.setAttribute('strength', new lib.BufferAttribute(opacity, 1).setUsage(lib.DynamicDrawUsage));
    const network = new lib.LineSegments(links, material(`
      attribute float strength;
      varying float alpha;
      void main() {
        gl_Position = projectStar(position);
        alpha = strength * (1. + glow);
      }`, `
      varying float alpha;
      void main() { gl_FragColor = vec4(.56,.76,1.,alpha); }`));
    network.frustumCulled = false;
    scene.add(network);

    function connect() {
      const archiveWeight = Math.max(0, 1 - Math.abs(2 - pose.stage));
      const limit = mix(screenScale * .136, networkSize * .43, archiveWeight);
      const intensity = .42 + archiveWeight * .23 - .36 * clamp(pose.stage - 3);
      let n = 0;
      for (let i = 0; i < anchors * 3; i += 3) {
        let degree = 0;
        for (let j = i + 3; j < anchors * 3 && degree < 4; j += 3) {
          const dx = positions[i] - positions[j];
          const dy = positions[i+1] - positions[j+1];
          const dz = (positions[i+2] - positions[j+2]) * .65;
          const distance = (dx*dx + dy*dy + dz*dz) / (limit*limit);
          if (distance >= 1) continue;
          for (let axis = 0; axis < 3; axis++) {
            segments[n*6 + axis] = positions[i + axis];
            segments[n*6 + 3 + axis] = positions[j + axis];
          }
          opacity[2*n] = opacity[2*n+1] = intensity * (1 - distance) ** 2;
          degree++;
          n++;
        }
      }
      links.setDrawRange(0, n * 2);
      links.attributes.position.needsUpdate = true;
      links.attributes.strength.needsUpdate = true;
    }

    const skyCount = () => small ? 780 : 2200;
    let pixelRatio;
    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      small = compact.matches;
      screenScale = Math.min(width, height);
      count = small ? 4400 : capacity;
      anchors = small ? 102 : 244;
      pixelRatio = Math.min(devicePixelRatio, small ? 1.5 : 1.65, 2100 / width);
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);
      uniforms.resolution.value = [width, height];
      uniforms.density.value = pixelRatio;
      uniforms.skyStart.value = count - skyCount();
      uniforms.nodeCount.value = anchors;
      stars.setDrawRange(0, count);
      formations();
      for (let i = count - skyCount(); i < count; i++) {
        positions[i*3] = seeds[i*4] * width;
        positions[i*3+1] = seeds[i*4+1] * height;
        positions[i*3+2] = (seeds[i*4+2] - .48) * screenScale;
      }
    }
    function animateStars(t) {
      const phase = pose.stage;
      const rotation = pose.turn + t * .052;
      const sin = Math.sin(rotation);
      const cos = Math.cos(rotation);
      const galaxyAngle = t * .036 + pose.turn * .4;
      const sg = Math.sin(galaxyAngle);
      const cg = Math.cos(galaxyAngle);
      const first = Math.min(3, Math.floor(phase));
      const blend = phase - first;
      const [halo, work, shell, wave, galaxy] = shapes;
      const x = [0, 0, 0, 0, 0];
      const y = [0, 0, 0, 0, 0];
      const z = [0, 0, 0, 0, 0];
      const turbulence = 4 * blend * (1 - blend);
      const scatter = 1 - intro.amount;
      const centerY = networkY + (small ? pose.drift * height * .39 : 0);
      for (let i = 0; i < count - skyCount(); i++) {
        const j = i * 3;
        const k = i * 4;
        const q = seeds[k] * tau;
        const drift = Math.sin(t * .38 + q * 3 + seeds[k+2] * 4);
        const sway = Math.cos(t * .25 + q * 2);
        x[0] = halo[j] + sway * screenScale * .021;
        y[0] = halo[j+1] + drift * screenScale * .019;
        z[0] = halo[j+2];
        x[1] = work[j] + drift * 13;
        y[1] = work[j+1] - pose.rise + sway * 14;
        z[1] = work[j+2];
        x[2] = networkX + shell[j] * cos - shell[j+2] * sin;
        y[2] = centerY + shell[j+1] + drift * 5;
        z[2] = shell[j] * sin + shell[j+2] * cos;
        x[3] = wave[j];
        y[3] = wave[j+1] + Math.sin(q * 2 + t * .64) * screenScale * .064;
        z[3] = wave[j+2];
        const gx = galaxy[j] * cg - galaxy[j+1] * sg;
        const gy = galaxy[j] * sg + galaxy[j+1] * cg;
        x[4] = galaxyX + gx;
        y[4] = galaxyY + gy * .53 - gx * .32 + galaxy[j+2];
        z[4] = gy * .74;
        const flow = (seeds[k+3] - .5) * screenScale;
        positions[j] = mix(x[first], x[first+1], blend) + flow * (.28 * turbulence + scatter * 1.88);
        positions[j+1] = mix(y[first], y[first+1], blend)
          + (seeds[k+2] - .5) * height * (scatter * 1.4 + turbulence * .44);
        positions[j+2] = mix(z[first], z[first+1], blend) + turbulence * flow * .5;
      }
      coords.needsUpdate = true;
    }

    let elapsed = 0;
    let lastDraw = 0;
    let nextDraw = 0;
    function draw(time) {
      // Carry fractional frame time forward, including on high-refresh displays.
      if (time + .001 < nextDraw) return;
      const interval = 1 / (small ? 30 : 60);
      nextDraw = (time - nextDraw >= interval ? time : nextDraw) + interval;
      elapsed += Math.min(.075, time - lastDraw);
      lastDraw = time;
      animateStars(elapsed);
      connect();
      uniforms.mouse.value[0] = pointer.x;
      uniforms.mouse.value[1] = pointer.y;
      uniforms.interaction.value = pointer.active;
      uniforms.pull.value = pointer.attraction;
      uniforms.light.value = pointer.flash;
      uniforms.stage.value = pose.stage;
      uniforms.shift.value = scrollY;
      uniforms.clock.value = elapsed;
      const px = pointer.active * (pointer.x - width / 2) * -.014;
      const py = pointer.active * (pointer.y - height / 2) * -.016 - pose.stage * height * .009;
      mist.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0)';
      renderer.render(scene, camera);
    }
    return {resize, draw};
  }
  let engine;
  let trigger;
  function playback() {
    if (!engine) return;
    if (!trigger || document.hidden || dialog.open) gsap.ticker.remove(engine.draw);
    else gsap.ticker.add(engine.draw);
  }
  function follow(event) {
    if (event.pointerType !== 'mouse') return;
    const target = event.target.closest('.feature, .email');
    gsap.to(pointer, { x: event.clientX, y: event.clientY, active: 1, attraction: target ? 1 : 0,
      duration: .9, ease: 'power2.out', overwrite: 'auto' });
  }
  function release() {
    gsap.to(pointer, {active: 0, attraction: 0, duration: 1, overwrite: 'auto'});
  }
  function illuminate(event) {
    const link = event.target.closest('.catalogue a');
    if (!link || link.contains(event.relatedTarget)) return;
    gsap.fromTo(pointer, {flash: 1}, {flash: 0, duration: 1.7, overwrite: 'auto'});
  }
  function tilt(event) {
    if (event.pointerType !== 'mouse') return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    gsap.to(card, {rotationX: -y * 7, rotationY: x * 8, duration: .85, overwrite: 'auto'});
  }
  function resetTilt(event) {
    gsap.to(event.currentTarget, {rotationX: 0, rotationY: 0, duration: 1.2, overwrite: 'auto'});
  }
  const resizeObserver = new ResizeObserver(() => ScrollTrigger.refresh());
  const modalObserver = new MutationObserver(playback);
  function stop() {
    still.hidden = false;
    canvas.hidden = true;
    if (!trigger) return;
    trigger.kill(false, true);
    trigger = null;
    playback();
    resizeObserver.disconnect();
    modalObserver.disconnect();
    gsap.killTweensOf([pointer, intro]);
    document.removeEventListener('visibilitychange', playback);
    document.removeEventListener('pointermove', follow);
    document.removeEventListener('pointerleave', release);
    document.removeEventListener('pointerover', illuminate);
    mist.style.transform = '';
    for (const card of cards) {
      card.removeEventListener('pointermove', tilt);
      card.removeEventListener('pointerleave', resetTilt);
      gsap.killTweensOf(card);
      gsap.set(card, {clearProps: 'transform'});
    }
  }
  function syncMotion() {
    if (root.classList.contains('rm')) {
      stop();
      return;
    }
    if (trigger) return;
    if (!engine) {
      const context = canvas.getContext('webgl2', {alpha: true, antialias: true});
      if (!context) return;
      engine = makeRenderer(context);
    }
    canvas.hidden = false;
    engine.resize();
    trigger = ScrollTrigger.create({
      start: 0, end: 'max', animation: path, scrub: .85,
      onRefreshInit: engine.resize
    });
    resizeObserver.observe(document.querySelector('main'));
    modalObserver.observe(dialog, {attributes: true, attributeFilter: ['open']});
    document.addEventListener('visibilitychange', playback);
    document.addEventListener('pointermove', follow, {passive: true});
    document.addEventListener('pointerleave', release);
    document.addEventListener('pointerover', illuminate);
    for (const card of cards) {
      card.addEventListener('pointermove', tilt);
      card.addEventListener('pointerleave', resetTilt);
    }
    gsap.fromTo(intro, {amount: scrollY > height * .5 ? 1 : 0},
      {amount: 1, duration: 3.5, ease: 'power2.inOut'});
    still.hidden = true;
    playback();
  }
  canvas.addEventListener('webglcontextlost', stop);
  canvas.addEventListener('webglcontextrestored', syncMotion);
  window.addEventListener('portfolio-motion', syncMotion);
  syncMotion();
})();
