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
        pixels.data[i] = 25 + violet * 74;
        pixels.data[i + 1] = 61 - violet * 19;
        pixels.data[i + 2] = 141;
        pixels.data[i + 3] = intensity * 127;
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
      const x = random() * still.width;
      const y = i < 1100 ? 500 + Math.sin(x / 247 + (i % 2) * Math.PI) * 220 + bell() * 107 : random() * still.height;
      pen.fillStyle = i % 3 ? '#85a4ff' : i % 2 ? '#ffb677' : '#ab89e2';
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
    const scale = Math.min(width, height);
    const split = grid.left + grid.width / 2;
    const top = grid.top - works.top;
    const gap = parseFloat(getComputedStyle(cards[0].parentElement).gap);
    const cardHeight = cards[0].offsetHeight;
    const cardWidth = cards[0].offsetWidth;
    const workTravel = small ? Math.max(0, top + cardHeight * 2 + gap - height + 54) : 0;
    const heading = box('#archive h2');
    networkX = small ? width * .79 : archive.left + archive.width * .446;
    networkY = small ? heading.top - archive.top + heading.height * .39 : height * .5;
    networkSize = small ? Math.min(54, width * .14) : Math.min(archive.width * .19, height * .33);
    galaxyX = small ? width / 2 : about.left + about.width * .68;
    galaxyY = height * (small ? .27 : .47);
    const galaxySize = small ? Math.min(width * .57, height * .29) : Math.min(about.width * .39, height * .61);
    const strandWidth = small ? width * .69 : Math.min(width * .61, height * 1.28);
    seed = 5192;
    for (let i = 0; i < count; i++) {
      const j = i * 3;
      const u = seeds[i*4];
      const p = 2 * u - 1;
      const lane = i % 4;
      const side = lane % 2 ? 1 : -1;
      const pair = lane < 2 ? -1 : 1;
      const noise = bell();
      const deep = bell();
      const anchor = i < anchors;
      const loose = anchor || i % 7 === 0;
      const spread = loose ? .22 : i % 3 ? .052 : .009;
      const offsetX = deep * scale * spread;
      const offsetY = noise * scale * spread;
      // Open, intersecting strands twist in depth behind the portrait.
      const twist = p * 5.35 + pair * .55;
      const spanY = small ? Math.min(scale * .91, hero.height * .44) : scale;
      shapes[0][j] = width * .5 + strandWidth * (p + .11 * Math.sin(twist) + pair * .035) + offsetX;
      shapes[0][j+1] = hero.height * (small ? .36 : .49) +
        spanY * (side * (.22 * Math.sin(twist) + .37 * p)
        + .065 * Math.sin(9 * p - lane) + pair * .13) + offsetY;
      shapes[0][j+2] = scale * (.27 * Math.cos(twist) * side + deep * spread);
      // One narrow path swings up from below the left shoulder, crossing the
      // other strands just above the silhouette before opening to the right.
      if (lane === 1 || lane === 2) {
        const angle = p * 3.6 + side * .26;
        const arc = Math.cos(angle);
        shapes[0][j] = width * .5 + strandWidth * (p * .82 - .15 * arc + .07) + offsetX * .8;
        shapes[0][j+1] = hero.height * (small ? .36 : .48) + spanY *
          (-.31 * arc - p * .41 - .03 + side * .065 + .035 * Math.sin(p * 10)) + offsetY * .78;
        shapes[0][j+2] = scale * (.28 * Math.sin(angle) + deep * spread);
      }

      // The bands part at the seam, curling past opposite corners of the cards.
      const cx = small ? split : split + side * (gap + cardWidth) * .5;
      const cy = top + cardHeight / 2 + (small && side > 0 ? cardHeight + gap : 0);
      const bend = p * 3.46 + pair * .37;
      shapes[1][j] = cx + cardWidth * (.7 * p + .12 * Math.sin(bend)) + offsetX * .64;
      shapes[1][j+1] = cy + cardHeight * (pair * .61 * Math.cos(bend * .68)
        - side * .33 * p + .1 * Math.sin(bend * 2)) + offsetY * .62;
      shapes[1][j+2] = scale * (.2 * Math.sin(bend) + deep * spread);

      // Four ridges of an open, folded surface. Stars spread across it to form a map.
      const ridge = p * 3.8 + lane * 1.17;
      const widthAt = .73 + .28 * Math.sin(p * 5 + lane);
      const scatter = anchor ? .53 : .13 + .52 * seeds[i*4+1];
      shapes[2][j] = networkSize * (Math.sin(ridge) * widthAt + noise * scatter + p * .31);
      shapes[2][j+1] = networkSize * (1.42 * p + deep * scatter + pair * .18);
      shapes[2][j+2] = networkSize * (.46 * Math.cos(ridge) + deep * .38);

      // An asymmetric figure eight passes behind the shoulders, then fans out.
      const a = u * tau + pair * .16;
      const span = small ? width * .55 : about.width * .37;
      shapes[3][j] = portrait.left + portrait.width * .52 + Math.sin(a) * span + offsetX * .55;
      shapes[3][j+1] = portrait.top - about.top + portrait.height *
        (.47 + .205 * Math.sin(a * 2) + .13 * Math.cos(a) + side * .064) + offsetY * .58;
      shapes[3][j+2] = Math.cos(a) * scale * .27 + deep * 60;

      // Logarithmic arms in a tilted disc. Pack dust into a small luminous core.
      const distance = Math.pow(u, anchor ? .86 : 1.49);
      const spiral = Math.log(.105 + distance) * 4.1 + lane * tau / 4 + noise * (loose ? 1.21 : .11);
      shapes[4][j] = Math.cos(spiral) * distance * galaxySize;
      shapes[4][j+1] = Math.sin(spiral) * distance * galaxySize;
      shapes[4][j+2] = deep * galaxySize * (.004 + spread * .28);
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

  // Two foreground filaments skim the jacket. Cache the fine dust and draw just
  // the travelling glint while the corresponding section is visible.
  function makeThread(canvas) {
    const w = 1440;
    const h = 594;
    const layer = document.createElement('canvas');
    layer.width = canvas.width = w;
    layer.height = canvas.height = h;
    const ctx = layer.getContext('2d');
    const front = canvas.getContext('2d');
    const yAt = (u, strand) => h * (.14 + u * .69 + .072 * Math.sin(u * 6.9 - .3)
      + .031 * Math.sin(14 * u + strand) + strand * .032);
    const colors = ['#ffb06f', '#ffd699', '#9d9ffa', '#fff0df'];
    const fade = u => Math.sin(Math.PI * u) ** 1.5;
    ctx.globalCompositeOperation = 'lighter';
    for (let n = 0; n < 3; n++) {
      const gradient = ctx.createLinearGradient(0, 0, w, 0);
      gradient.addColorStop(0, '#756fff00');
      gradient.addColorStop(.32, '#fba785');
      gradient.addColorStop(.65, '#ffd7b3');
      gradient.addColorStop(1, '#f496e600');
      ctx.strokeStyle = gradient;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) ctx.lineTo(x, yAt(x / w, n));
      for (const thickness of [24, 7, 1.4]) {
        ctx.globalAlpha = (n ? .23 : .82) / Math.sqrt(thickness);
        ctx.lineWidth = thickness;
        ctx.stroke();
      }
    }
    for (let i = 0; i < 2550; i++) {
      const u = random();
      const y = yAt(u, i % 3) + bell() * (i % 3 ? 22 : 112);
      const r = random() ** 4 * 2.2 + .48;
      ctx.globalAlpha = fade(u) * (.2 + random() * .8);
      ctx.fillStyle = colors[i % 4];
      ctx.beginPath();
      ctx.arc(w * u, y, r, 0, tau);
      ctx.fill();
    }
    function glint(pen, u, size, strength) {
      pen.save();
      pen.globalAlpha = strength;
      pen.translate(w * u, yAt(u, 0));
      pen.rotate(.48);
      const light = pen.createRadialGradient(0, 0, 0, 0, 0, size);
      light.addColorStop(0, '#fffef4');
      light.addColorStop(.06, '#ffead2');
      light.addColorStop(.15, '#ffb572a0');
      light.addColorStop(.5, '#ff916c2b');
      light.addColorStop(1, '#ff904300');
      pen.fillStyle = light;
      pen.fillRect(-size,-size,size*2,size*2);
      for (let i = 0; i < 4; i++) {
        pen.rotate(Math.PI / 2);
        pen.beginPath();
        pen.moveTo(-size * .04, 0);
        pen.lineTo(0, size * .86);
        pen.lineTo(size * .04, 0);
        pen.fill();
      }
      pen.restore();
    }
    for (const [u, size] of [[.17,49],[.32,89],[.49,36],[.62,68],[.76,105],[.86,33]]) {
      glint(ctx,u,size,.94);
    }
    let last = -1;
    return t => {
      if (t - last < .042) return;
      last = t;
      front.clearRect(0,0,w,h);
      front.drawImage(layer,0,0);
      const u = (t * .076 + .37) % 1;
      front.globalCompositeOperation = 'lighter';
      glint(front,u,95,fade(u));
      front.globalCompositeOperation = 'source-over';
      canvas.style.rotate = (Math.sin(t * .32) * 3 - 2) + 'deg';
    };
  }

  function makeRenderer(context) {
    const threads = Array.from(document.querySelectorAll('.thread'), makeThread);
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
        float galaxy = smoothstep(3.3,4.,stage);
        float map = max(0.,1.-abs(stage-2.));
        float lane = mod(float(gl_VertexID),4.);
        vec3 blue = vec3(.31,.52,1.);
        vec3 violet = vec3(.62,.39,1.);
        vec3 amber = vec3(1.,.49,.205);
        color = mix(blue, violet, smoothstep(.32,.88,seed.y));
        if (lane == 2.) color = blue;
        if (lane == 1. || seed.w < .09) color = amber;
        if (seed.w > .84) color = vec3(.98,.92,.86);
        if (!sky) color = mix(color, mix(amber,blue,smoothstep(.49,.84,seed.x)),galaxy*.9);
        float bright = pow(seed.z, 5.);
        float size = sky ? 2.3 + bright * 4. : 3.3 + bright * 4.2;
        flare = 0.;
        energy = sky ? .39 + .46 * bright : .48 + .39 * bright;
        if (node) {
          size = 10. + bright * 32.;
          energy = .91 + .58 * bright;
          flare = smoothstep(.73,.98,seed.z);
          color = mix(color, vec3(1.), .18);
        } else if (!sky && mod(float(gl_VertexID),13.) == 0.) {
          // Soft pools of scattered light follow the same curves as the pinpoints.
          size = 36. + 91. * seed.w;
          energy = .042 * (1. - .8 * map);
          flare = -1.;
        }
        vec2 uv = p.xy / resolution;
        float title = smoothstep(.11,.22,abs(uv.x-.5)) * (1.-smoothstep(.08,.23,abs(uv.y-.5)));
        if (resolution.x < 741.) title = 1.-smoothstep(.06,.18,abs(uv.y-.62));
        energy *= 1. - title * .7 * max(0.,1.-stage);
        if (!sky) energy *= 1. - .35 * map;
        if (resolution.x < 741. && !sky) {
          energy *= 1. - (node ? .33 : .88) * map - .46 * galaxy;
          size *= 1. - .23 * map - .16 * galaxy;
        }
        energy *= (1. + pulse * .28 + glow);
        gl_PointSize = density * size * (1. + pulse * .09 + glow * .19);
      }`, `
      varying vec3 color;
      varying float energy;
      varying float flare;
      void main() {
        vec2 uv = gl_PointCoord * 2. - 1.;
        float d = length(uv);
        if (flare < 0.) {
          gl_FragColor = vec4(color, energy * exp(-d*d*6.));
          return;
        }
        float core = exp(-d*d*49.);
        float halo = pow(max(0.,1.-d), 2.7);
        vec2 axes = abs(mat2(.86,.5,-.5,.86) * uv);
        float rays = exp(-min(axes.x,axes.y)*37.) * max(0.,1.-d) * flare;
        gl_FragColor = vec4(color + core*.57 + rays*.28, energy*(core + halo*.57 + rays*.87));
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
      varying vec3 tint;
      void main() {
        gl_Position = projectStar(position);
        tint = strength > 0. ? vec3(.43,.57,1.) : vec3(1.,.61,.34);
        alpha = abs(strength) * (1. + glow);
      }`, `
      varying float alpha;
      varying vec3 tint;
      void main() { gl_FragColor = vec4(tint,alpha); }`));
    network.frustumCulled = false;
    scene.add(network);

    function connect() {
      const archiveWeight = Math.max(0, 1 - Math.abs(2 - pose.stage));
      const limit = mix(screenScale * .166, networkSize * .73, archiveWeight);
      const intensity = .43 + archiveWeight * .24 - .33 * clamp(pose.stage - 3);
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
          const tint = i % 4 === 3 || j % 4 === 3 ? -1 : 1;
          opacity[2*n] = opacity[2*n+1] = tint * intensity * (1 - distance) ** 1.7;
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
      count = small ? 4600 : capacity;
      anchors = small ? 88 : 192;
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
      const galaxyAngle = t * .036 + pose.turn * .4;
      const sg = Math.sin(galaxyAngle);
      const cg = Math.cos(galaxyAngle);
      const first = Math.min(3, Math.floor(phase));
      const blend = phase - first;
      const [weave, work, folds, wave, galaxy] = shapes;
      const x = [0, 0, 0, 0, 0];
      const y = [0, 0, 0, 0, 0];
      const z = [0, 0, 0, 0, 0];
      const turbulence = 4 * blend * (1 - blend);
      const scatter = 1 - intro.amount;
      const centerY = networkY + (small ? pose.drift * height * .32 : 0);
      const mapAngle = Math.sin(rotation) * .42;
      const mapCos = Math.cos(mapAngle);
      const mapSin = Math.sin(mapAngle);
      for (let i = 0; i < count - skyCount(); i++) {
        const j = i * 3;
        const k = i * 4;
        const q = seeds[k] * tau;
        const drift = Math.sin(t * .38 + q * 3 + seeds[k+2] * 4);
        const sway = Math.cos(t * .25 + q * 2);
        const phaseOffset = (i % 4) * 1.35;
        const breath = Math.sin(q * 1.6 + phaseOffset + t * .35);
        x[0] = weave[j] + sway * screenScale * .022;
        y[0] = weave[j+1] + breath * screenScale * .034;
        z[0] = weave[j+2] + drift * 16;
        x[1] = work[j] + breath * 14;
        y[1] = work[j+1] - pose.rise + sway * 17;
        z[1] = work[j+2];
        x[2] = networkX + folds[j] * mapCos - folds[j+2] * mapSin;
        y[2] = centerY + folds[j+1] * (small ? .48 : 1) + drift * networkSize * .075;
        z[2] = folds[j] * mapSin + folds[j+2] * mapCos;
        x[3] = wave[j] + sway * screenScale * .03;
        y[3] = wave[j+1] + breath * screenScale * .048;
        z[3] = wave[j+2];
        const gx = galaxy[j] * cg - galaxy[j+1] * sg;
        const gy = galaxy[j] * sg + galaxy[j+1] * cg;
        x[4] = galaxyX + gx;
        y[4] = galaxyY + gy * .35 - gx * .22 + galaxy[j+2];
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
      if (pose.stage < 1) threads[0](elapsed);
      if (pose.stage > 2 && pose.stage < 4) threads[1](elapsed);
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
