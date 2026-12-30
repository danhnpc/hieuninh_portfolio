// V6 · Enchanted Forest. Layout is in CSS pixels, with positive Z towards the viewer.
(() => {
  'use strict';
  const T = window.ForestLib;
  if (!T) return;
  const { gsap, ScrollTrigger, Vector3: V } = T;
  const theme = window.ForestTheme;
  gsap.registerPlugin(ScrollTrigger);
  const root = document.documentElement;
  const $ = (selector) => document.querySelector(selector);
  const canvas = $('#forest');
  const woodland = $('.woodland');
  const workSection = $('#works');
  const plate = $('.habitat img');
  const moss = $('.moss');
  const dialog = $('#project');
  const cards = [...document.querySelectorAll('.feature')];
  const compact = matchMedia('(max-width: 740px), (max-aspect-ratio: 4/5)');
  const tau = Math.PI * 2;
  let seed = 400;
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const mix = (a, b, t) => a + (b - a) * t;
  const clamp = (n) => Math.max(0, Math.min(1, n));
  const smooth = (n) => clamp(n) ** 2 * (3 - 2 * clamp(n));
  // Keep the forest running behind the solid page backgrounds.
  const header = $('header');
  function setForestDepth({ progress }) {
    header.classList.toggle('on-page', progress >= .96);
    workSection.style.setProperty('--glass-entry', smooth(progress / .62));
  }
  ScrollTrigger.create({
    trigger: $('#home'), start: 'top top', end: 'bottom top',
    onUpdate: setForestDepth, onRefresh: setForestDepth,
  });
  const pose = { stage: 0, rise: 0, depth: 0 };
  const intro = { light: 0, growth: 0 };
  const pointer = { x: 0, y: 0, power: 0, pull: 0, wave: 0, burst: 0 };
  const uniforms = {
    time: { value: 0 },
    stage: { value: 0 },
    clearing: { value: 0 },
    light: { value: 0 },
    wave: { value: 0 },
    screenSize: { value: [1, 1] },
    sun: { value: [0.7, 0.2] },
    seedPos: { value: [0.7, 0.5] },
    dpr: { value: 1 },
    leafBase: { value: new V() },
    leafMid: { value: new V() },
    leafTip: { value: new V() },
    season: { value: 0 },
  };
  const atmosphere = {};
  for (const [name, value] of Object.entries(theme.config)) {
    if (typeof value === 'string') continue;
    atmosphere[name] = { value: Array.isArray(value) ? new V(...value) : value };
  }
  Object.assign(uniforms, atmosphere);

  // The forest shaders use display RGB. Keep both ramps in that same space.
  const ramp = colors => colors.map(rgb =>
    new V(rgb >> 16, (rgb >> 8) & 255, rgb & 255).multiplyScalar(1 / 255));
  // Keep the original canopy, then settle into olive and emerald at the edges.
  const nature = ramp([0x47785e, 0x96be99, 0x648b70, 0x87aa83, 0x496b41, 0x739450]);
  const midnight = ramp([0x106747, 0x249789, 0x275640, 0x2c6244, 0x416449, 0x31563e]);
  const daylightColor = new V();
  function sampleSpectrum(out, position, daylight) {
    position = Math.max(0, Math.min(position, nature.length - 1));
    const i = Math.min(Math.floor(position), nature.length - 2);
    const t = smooth(position - i);
    daylightColor.lerpVectors(nature[i], nature[i + 1], t);
    out.lerpVectors(midnight[i], midnight[i + 1], t).lerp(daylightColor, daylight);
  }
  // Sample either side of the current stop for gradients along each blade.
  function updateBotany(progress) {
    uniforms.season.value = progress;
    const daylight = atmosphere.daylight.value;
    const position = progress * (nature.length - 1) + uniforms.clearing.value * 1.25 * (1 - progress);
    sampleSpectrum(uniforms.leafBase.value, position - .65, daylight);
    sampleSpectrum(uniforms.leafMid.value, position, daylight);
    sampleSpectrum(uniforms.leafTip.value, position + .72, daylight);
  }

  let atmosphereTween;
  function updateAtmosphere(immediate = false) {
    atmosphereTween?.kill();
    atmosphereTween = immediate || theme.reduceMotion
      ? null
      : gsap.timeline({ defaults: { duration: 1.1, ease: 'sine.inOut' } });
    for (const [name, uniform] of Object.entries(atmosphere)) {
      const value = theme.config[name];
      if (Array.isArray(value)) {
        const [x, y, z] = value;
        if (atmosphereTween) atmosphereTween.to(uniform.value, { x, y, z }, 0);
        else uniform.value.set(x, y, z);
      } else if (atmosphereTween) {
        atmosphereTween.to(uniform, { value }, 0);
      } else {
        uniform.value = value;
      }
    }
  }
  function surface(vertexShader, fragmentShader, options = {}) {
    return new T.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      side: T.DoubleSide,
      ...options,
    });
  }
  // Perspective-scattered shafts, soft haze and a local pool of light over the seed.
  function sunbeams() {
    const rays = new T.Mesh(
      new T.PlaneGeometry(2, 2),
      surface(
        `
      varying vec2 v;
      void main(){ v=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }
    `,
        `
      varying vec2 v;
      uniform float time, stage, light, wave, clearing;
      uniform vec3 sunTint, hazeTint;
      uniform float sunStrength, hazeStrength, daylight;
      uniform vec2 sun, screenSize, seedPos;
      void main(){
        vec2 aspect=vec2(screenSize.x/screenSize.y,1.);
        float contact=smoothstep(3.15,4.,stage);
        vec2 source=sun-vec2(.18*(1.-contact),0.);
        vec2 d=(v-source)*aspect;
        float a=atan(d.x,d.y)-mix(.47,-.48,contact);
        float flutter=.045*sin(time*.19+stage);
        float breaks=.5+.5*sin(23.*a+flutter*9.+1.6*sin(a*6.-time*.16));
        float dust=.55+.45*sin(63.*a+sin(27.*a+time*.18)*1.3+time*.09);
        float rays=pow(breaks,2.)*.38+pow(dust,5.)*.22+.21;
        // Daylight favors the illuminated gaps in the canopy over diffuse glow.
        rays=mix(rays,.09+.62*pow(breaks,3.)+.36*pow(dust,6.),daylight);
        float beam=exp(-a*a*4.8)*exp(-length(d)*1.7)*smoothstep(-.09,.16,d.y);
        float mist=.5+.5*sin(v.y*17.+sin(v.x*10.+time*.08)+time*.12);
        float glow=exp(-length(d)*5.8);
        float seed=exp(-length((v-seedPos)*aspect)*10.)*smoothstep(3.42,4.,stage);
        vec3 tint=sunTint*(glow*mix(.26,.16,daylight)+beam*rays*.61)*sunStrength
          +vec3(1.,.77,.42)*seed*.51
          +hazeTint*(.038+.045*mist)*sin(v.y*3.14)*hazeStrength;
        vec3 canopy=sunTint*beam*rays*.24*sunStrength+vec3(.16,.125,.065)*seed;
        tint=mix(tint+wave*beam*.12,canopy,clearing)*light;
        gl_FragColor=vec4(tint,tint.r);
      }`,
        {
          transparent: true,
          premultipliedAlpha: true,
          depthWrite: false,
          depthTest: false,
          blending: T.AdditiveBlending,
        },
      ),
    );
    rays.frustumCulled = false;
    rays.renderOrder = -3;
    return rays;
  }

  // A tapered tube per limb. Rings share vertices, forks share their parent's spine.
  const sides = 6,
    steps = 18;
  function limbGeometry(accent) {
    const geo = new T.BufferGeometry();
    const indices = [],
      uv = [];
    for (let j = 0; j <= steps; j++)
      for (let i = 0; i < sides; i++) {
        uv.push(i / sides, j / steps, accent ? 1 : 0);
        if (j === steps) continue;
        const a = j * sides + i,
          b = j * sides + ((i + 1) % sides);
        indices.push(a, b, a + sides, b, b + sides, a + sides);
      }
    geo.setIndex(indices);
    geo.setAttribute('branchData', new T.BufferAttribute(new Float32Array(uv), 3));
    geo.setAttribute(
      'position',
      new T.BufferAttribute(new Float32Array((steps + 1) * sides * 3), 3).setUsage(T.DynamicDrawUsage),
    );
    return geo;
  }
  const bark = surface(
    `
    attribute vec3 branchData;
    varying vec3 tex;
    varying vec2 loc;
    void main(){
      tex=branchData;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      loc=gl_Position.xy/gl_Position.w;
    }`,
    `
    varying vec3 tex;
    varying vec2 loc;
    uniform float time,wave,clearing;
    uniform float ambient;
    uniform vec3 sunTint, leafBase, leafMid;
    uniform float daylight;
    void main(){
      float ridge=sin(tex.x*86.+2.*sin(tex.y*9.)+sin(tex.y*46.));
      float lit=pow(max(0.,sin(tex.x*6.283+2.5)),3.);
      float moss=smoothstep(.3,1.,sin(tex.y*12.+ridge*.4+tex.x*4.));
      vec3 c=mix(vec3(.072,.072,.04),vec3(.135,.226,.104),moss*.76);
      // Only moss on the tapered ends of the branches takes on pigment.
      vec3 dye=mix(leafBase,leafMid,tex.y);
      float mask=tex.z*smoothstep(.22,.85,tex.y);
      c=mix(c,dye*.42,moss*mask*.8)+dye*lit*mask*(1.-daylight)*.18;
      float ripple=wave*exp(-pow(abs(length(loc)-1.7*(1.-wave))*5.,2.));
      vec3 bark=c*(.8+.26*ridge)*ambient+sunTint*vec3(.86,.747,.625)*(lit*(.32+ridge*.09)+ripple);
      vec3 wood=mix(vec3(.105,.124,.095),vec3(.22,.215,.18),daylight);
      float rim=pow(abs(cos(tex.x*6.283)),8.);
      wood*=.9+.17*ridge+.11*moss;
      wood+=vec3(.11,.091,.061)*rim*(.67+.33*ridge);
      wood+=vec3(.85,.81,.58)*(lit*(.105+.08*daylight)+.1*ripple);
      gl_FragColor=vec4(mix(bark,wood,clearing),1.);
    }`,
  );
  function writeLimb(limb, radius, growth) {
    const attr = limb.mesh.geometry.attributes.position;
    const spine = limb.spine;
    limb.mesh.visible = radius > 0.12 && growth > 0.01;
    if (!limb.mesh.visible) return;
    for (let j = 0; j <= steps; j++) {
      const center = spine[j],
        a = spine[Math.max(j - 1, 0)],
        b = spine[Math.min(j + 1, steps)];
      const angle = Math.atan2(b.y - a.y, b.x - a.x) + Math.PI * 0.5;
      const r = radius * (1 - (0.95 * j) / steps) * clamp((growth - j / steps) * 9);
      for (let k = 0; k < sides; k++) {
        const q = (tau * k) / sides,
          f = r * Math.cos(q);
        attr.setXYZ(
          j * sides + k,
          center.x + f * Math.cos(angle),
          center.y + f * Math.sin(angle),
          center.z + r * Math.sin(q),
        );
      }
    }
    attr.needsUpdate = true;
  }
  // A folded blade with a raised midrib and translucent, vein-textured edges.
  function leafGeometry(petal = false) {
    const geo = new T.BufferGeometry(),
      pos = [],
      uv = [],
      idx = [];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10,
        curve = Math.sin(Math.PI * u);
      for (let j = -1; j <= 1; j++) {
        pos.push(
          petal ? u - .05 * (1 - Math.abs(j)) * u ** 8 : u,
          j * (petal ? .41 * Math.sqrt(curve) * (.55 + u) : .255 * curve ** .86 + .046 * curve),
          petal ? .18 * u * u + .1 * curve * Math.abs(j)
            : .14 * u * u + .065 * curve * (1 - Math.abs(j)),
        );
        uv.push(u, j);
        const a = i * 3 + j + 1;
        if (i < 10 && j < 1) idx.push(a, a + 1, a + 3, a + 1, a + 4, a + 3);
      }
    }
    geo.setIndex(idx);
    geo.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3));
    geo.setAttribute('uv', new T.BufferAttribute(new Float32Array(uv), 2));
    geo.computeVertexNormals();
    return geo;
  }
  function foliage(count) {
    const mesh = new T.InstancedMesh(
      leafGeometry(),
      surface(
        `
      varying vec2 v;
      varying vec3 tint;
      varying vec2 pigment;
      varying float facing;
      varying vec2 screen;
      void main(){
        vec4 p=instanceMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*modelViewMatrix*p;
        screen=gl_Position.xy/gl_Position.w;
        v=uv;
        tint=instanceColor;
        float id=float(gl_InstanceID);
        // One in five, including one of the three final sprout leaves.
        pigment=vec2(1.-step(.5,abs(mod(id,5.)-3.)),fract(id*.618034));
        vec3 n=normalize(mat3(instanceMatrix)*normal);
        facing=abs(dot(n,normalize(vec3(.64,-.73,.43))));
      }`,
        `
      varying vec2 v,screen,pigment;
      varying vec3 tint;
      varying float facing;
      uniform float time,wave,clearing;
      uniform float ambient;
      uniform vec3 foliageTint, sunTint, leafBase, leafMid, leafTip;
      uniform float daylight;
      void main(){
        float edge=abs(v.y);
        float vein=1.-smoothstep(0.,.045,edge);
        vein+=pow(max(0.,cos((v.x-edge*.21)*48.)),12.)*.27;
        float spec=pow(facing,7.);
        float flash=wave*exp(-pow(abs(length(screen)-(1.-wave)*1.6)*4.,2.));
        float u=smoothstep(0.,1.,v.x+.52*(pigment.y-.5)+.08*edge);
        vec3 dye=mix(leafBase,leafMid,smoothstep(0.,.55,u));
        dye=mix(dye,leafTip,smoothstep(.55,1.,u));
        vec3 leaf=tint*foliageTint;
        leaf=mix(leaf,vec3(dot(leaf,vec3(.21,.72,.07))),daylight*.24);
        vec3 blade=mix(leaf,dye*(.72+.20*pigment.y),pigment.x*(.7+.28*u));
        vec3 c=blade*(.43+.58*facing+.22*sin(v.x*3.14))*ambient+
          sunTint*vec3(1.,1.063,1.075)*(.23*spec+.095*vein+.16*pow(edge,7.)+flash*.65);
        c+=vec3(.32,.85,.92)*pigment.x*(1.-daylight)*(.26*vein+.09*exp(-edge*12.));
        vec3 green=mix(blade,dye,.32)*(.55+.36*facing+.19*sin(v.x*3.14));
        green*=mix(vec3(.64,.84,.68),vec3(1.,.96,.87),daylight);
        green+=vec3(.92,.92,.67)*(.11*spec+.052*vein+.135*pow(edge,8.)+.16*flash);
        gl_FragColor=vec4(mix(c,green,clearing),1.);
      }`,
      ),
      count,
    );
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled = false;
    const palette = [0x234a35, 0x384f29, 0x506631, 0x78946b, 0xad8c3e, 0x24391c, 0x15281b];
    for (let i = 0; i < count; i++)
      mesh.setColorAt(i, new T.Color().setHex(palette[i % palette.length]).convertLinearToSRGB());
    return mesh;
  }
  // One instanced draw for all the curved, five-petalled blossoms.
  function flowers(capacity) {
    const petals = new T.InstancedMesh(leafGeometry(true), surface(
      `
      varying vec2 v;
      varying float lightness;
      varying vec3 tint;
      void main(){
        v=uv;
        tint=instanceColor;
        vec3 n=normalize(mat3(instanceMatrix)*normal);
        lightness=.79+.21*abs(dot(n,normalize(vec3(.64,-.73,.43))));
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
      `
      varying vec2 v;
      varying float lightness;
      varying vec3 tint;
      uniform float ambient,daylight,clearing;
      void main(){
        float edge=smoothstep(.66,1.,max(v.x,abs(v.y)));
        vec3 blush=mix(tint*vec3(.93,.65,.84),tint,daylight);
        vec3 rim=mix(vec3(1.,.77,.87),vec3(1.,.95,.85),daylight);
        vec3 petal=mix(blush*vec3(.82,.47,.58),blush,smoothstep(.1,.57,v.x));
        petal=mix(petal,rim,.36*edge);
        petal*=.97+.03*cos(17.*v.y+2.*sin(v.x*4.));
        petal=mix(vec3(.99,.73,.32),petal,smoothstep(.1,.22,v.x));
        vec3 soft=mix(petal,vec3(1.,.81,.78),.34)*mix(.83,1.,daylight);
        petal=mix(petal,soft,clearing);
        gl_FragColor=vec4(petal*lightness*mix(1.,ambient,.44),1.);
      }`
    ), capacity);
    petals.instanceMatrix.setUsage(T.DynamicDrawUsage);
    petals.setColorAt(0, new T.Color());
    petals.instanceColor.setUsage(T.DynamicDrawUsage);
    petals.frustumCulled = false;
    return petals;
  }
  function pollen(count) {
    const geo = new T.BufferGeometry();
    geo.setAttribute(
      'position',
      new T.BufferAttribute(new Float32Array(count * 3), 3).setUsage(T.DynamicDrawUsage),
    );
    geo.setAttribute('noise', new T.BufferAttribute(Float32Array.from({ length: count }, rand), 1));
    const cloud = new T.Points(
      geo,
      surface(
        `
      attribute float noise;
      uniform float time,dpr,light,stage,clearing;
      uniform float pollenStrength,daylight,season;
      uniform vec3 pollenGold,pollenIvory,foliageTint;
      varying float lum;
      varying vec3 shade;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        float pulse=.78+.22*sin(time*(.6+noise)+noise*71.);
        float bright=pow(noise,6.);
        gl_PointSize=dpr*(3.4+bright*15.)*pulse*clamp(1.+position.z*.001,.55,1.55);
        lum=light*pulse*(.52+bright*.51)*pollenStrength;
        lum*=1.-clearing*.61;
        shade=mod(float(gl_VertexID),7.)<1.?vec3(.68,.85,.39)*foliageTint:mix(pollenGold,pollenIvory,noise*.78);
        float ice=(1.-daylight)*(1.-step(1.,mod(float(gl_VertexID),6.)));
        shade=mix(shade,mix(vec3(.21,.8,.9),vec3(.74,.94,1.),season),ice);
      }`,
        `
      varying float lum;
      varying vec3 shade;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float d=dot(p,p);
        gl_FragColor=vec4(shade,lum*(exp(-d*31.)+.28*exp(-d*4.5)));
      }`,
        { transparent: true, depthWrite: false, blending: T.AdditiveBlending },
      ),
    );
    cloud.frustumCulled = false;
    cloud.renderOrder = 2;
    return cloud;
  }

  function createForest(context) {
    const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(43, 1, 1, 12000);
    const woods = new T.Group();
    woods.scale.y = -1;
    const rays = sunbeams();
    scene.add(woods, rays);
    const path = gsap.timeline({ paused: true });
    let w, h, unit, mobile, count, leafCount, travel, seedX, seedY, scale, ratio;
    let routes, tracks, targets;
    const motes = pollen(1900),
      leaves = foliage(450),
      transform = new T.Object3D();
    woods.add(motes, leaves);
    // A soft, broken filament follows the same path as the moving pollen.
    const trailGeo = new T.BufferGeometry();
    const indices = [],
      coords = [];
    for (let j = 0; j <= 180; j++) {
      const k = 2 * j;
      coords.push(j / 180, -1, j / 180, 1);
      if (j < 180) indices.push(k, k + 1, k + 2, k + 1, k + 2, k + 3);
    }
    trailGeo.setIndex(indices);
    trailGeo.setAttribute('uv', new T.BufferAttribute(new Float32Array(coords), 2));
    const ribbon = new T.BufferAttribute(new Float32Array(362 * 3), 3).setUsage(T.DynamicDrawUsage);
    trailGeo.setAttribute('position', ribbon);
    const trail = new T.Mesh(
      trailGeo,
      surface(
        `
      varying vec2 v;
      void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,
        `
      uniform float time,stage,light,clearing;
      uniform float pollenStrength;
      uniform vec3 pollenGold;
      varying vec2 v;
      void main(){
        float arc=6.283*v.x;
        float head=pow(.5+.5*cos(3.*arc-time*.8),6.);
        float streak=.21*exp(-v.y*v.y*5.)+.63*exp(-v.y*v.y*170.);
        float fade=smoothstep(0.,.024,v.x)*smoothstep(0.,.024,1.-v.x);
        float energy=(.12+.85*head)*light*fade*smoothstep(.0,.8,abs(stage-2.));
        gl_FragColor=vec4(mix(pollenGold,vec3(1.,.91,.63),.35),streak*energy*pollenStrength*(1.-clearing));
      }`,
        { transparent: true, depthWrite: false, blending: T.AdditiveBlending },
      ),
    );
    trail.frustumCulled = false;
    trail.renderOrder = 1;
    woods.add(trail);
    const samples = Array.from({ length: 1900 }, () => ({
      u: rand(),
      v: rand(),
      z: rand(),
      q: rand(),
      r: rand(),
    }));
    const limbs = [];
    function addLimb(parent, attach, side, level) {
      const accent = level === 1 && attach % 4 === 0;
      const mesh = new T.Mesh(limbGeometry(accent), bark);
      mesh.frustumCulled = false;
      const limb = {
        parent,
        attach,
        side,
        level,
        mesh,
        bend: rand(),
        spine: Array.from({ length: steps + 1 }, () => new V()),
      };
      woods.add(mesh);
      limbs.push(limb);
      return limb;
    }
    for (const sign of [-1, 1]) {
      const trunk = addLimb(null, 0, sign, 0);
      for (let j = 0; j < 7; j++) {
        const fork = addLimb(trunk, 4 + j * 2, (j % 2 ? 1 : -1) * sign, 1);
        for (let k = 0; k < 2; k++) addLimb(fork, 8 + k * 5, (k ? 1 : -1) * sign, 2);
      }
    }
    const stem = addLimb(null, 0, 0, 3);
    // Fill outward-facing forks first. A second pass adds nearby flowers, then
    // buds along the finer twigs. Leave some sites green even at full bloom.
    const forks = limbs.filter(limb => limb.level === 1);
    const colors = [0xff97b4, 0xef728e, 0xffb19e, 0xff89a7, 0xffc0ca, 0xffe3c1]
      .map(hex => new T.Color().setHex(hex).convertLinearToSRGB());
    function flowerSites(compact) {
      const sites = [];
      const order = [0, 7, 2, 9, 1, 8, 3, 10, 4, 11, 5, 12, 6, 13];
      function add(fork, pass) {
        const branch = forks[fork];
        const short = branch.attach === 16;
        const twig = pass === 2 || pass === 4;
        const limb = twig && !short
          ? limbs.find(l => l.parent === branch && l.attach === (pass === 2 ? 8 : 13))
          : branch;
        const node = short ? [6, 2, 8, 4, 7][pass] : [9, 4, 11, 14, 7][pass];
        const size = [1, .74, .86, .65, .72][pass];
        const color = colors[(fork * 3 + pass + Math.floor(fork / 2)) % colors.length];
        sites.push({ limb, node, size, color });
      }
      const early = compact ? 4 : 8;
      for (let i = 0; i < early; i++) {
        add(order[i], 0);
        add(order[i], 1);
      }
      // The lower twigs stay visible beside the two Selected Work cards.
      const exposed = [0, 7, 1, 8];
      for (const fork of exposed) add(fork, 2);
      for (let i = early; i < order.length; i++) add(order[i], 0);
      for (let i = early; i < order.length; i++) add(order[i], 1);
      for (const fork of compact ? order.slice(0, 8) : order) {
        if (!exposed.includes(fork)) add(fork, 2);
      }
      if (!compact) {
        for (const pass of [3, 4]) for (const fork of order) add(fork, pass);
      }
      return sites;
    }
    const fullBloom = flowerSites(false);
    const compactBloom = flowerSites(true);
    const petals = flowers(fullBloom.length * 5 + 10);
    woods.add(petals);
    const rockMaterial = surface(
      `
      varying vec3 n,p;
      void main(){
        p=position;
        n=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      `
      varying vec3 n,p;
      uniform float ambient;
      void main(){
        float grain=fract(sin(dot(floor(p*79.),vec3(32.,45.,19.)))*6341.);
        float m=smoothstep(-.27,.42,-p.y+.25*sin(p.x*9.)+grain*.32);
        vec3 base=mix(vec3(.12,.115,.085),vec3(.32,.43,.15),m);
        float facing=max(0.,dot(n,vec3(.45,-.67,.48)));
        gl_FragColor=vec4(base*(.27+.78*facing)*(.74+.48*grain)*ambient,1.);
      }`,
    );
    const rocks = Array.from({ length: 12 }, (_, i) => {
      const rock = new T.Mesh(new T.IcosahedronGeometry(1, 1), rockMaterial);
      rock.rotation.z = (rand() - 0.5) * 0.6;
      woods.add(rock);
      // Two irregular clusters leave the central patch of moss clear.
      return { rock, dx: (i % 2 ? 1 : -1) * (0.46 + rand() * 0.68), size: 0.22 + rand() ** 2 * 1.2 };
    });

    const curve = (points) => new T.CatmullRomCurve3(points.map((p) => new V(...p))).getPoints(steps);
    function layout() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      mobile = compact.matches;
      unit = Math.min(w, h);
      count = mobile ? 820 : 1900;
      leafCount = mobile ? 210 : 450;
      ratio = Math.min(devicePixelRatio, mobile ? 1.4 : 1.6, 2000 / w);
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
      uniforms.dpr.value = ratio;
      uniforms.screenSize.value = [w, h];
      camera.aspect = w / h;
      camera.position.z = h / (2 * Math.tan((43 * Math.PI) / 360));
      camera.updateProjectionMatrix();
      woods.position.set(-w / 2, h / 2, 0);
      leaves.count = leafCount;
      motes.geometry.setDrawRange(0, count);
      const rect = (s) => $(s).getBoundingClientRect();
      const work = rect('#works'),
        archive = rect('#archive'),
        about = rect('#about');
      const photo = rect('#about img'),
        grid = rect('.features');
      const ch = cards[0].offsetHeight;
      const rows = Math.round(grid.height / ch);
      const y = grid.top - work.top;
      const heroH = rect('#home').height;
      const C = w * 0.5,
        H = heroH * (mobile ? 0.37 : 0.46);
      const X = mobile ? w * 0.8 : archive.left + archive.width * 0.17;
      const Y = mobile ? 105 : Math.max(321, h * 0.6);
      const A = photo.left + photo.width * 0.5,
        B = photo.top - about.top + photo.height * 0.5;
      const U = unit;
      seedX = mobile ? C : about.left + about.width * 0.76;
      seedY = h * (mobile ? 0.3 : 0.56);
      scale = mobile ? Math.min(w * 0.31, h * 0.155) : Math.min(about.width * 0.18, h * 0.235);
      moss.style.width = scale * 5.45 + 'px';
      moss.style.left = seedX - scale * 2.725 + 'px';
      moss.style.top = seedY - scale * 0.62 + 'px';
      uniforms.seedPos.value = [seedX / w, (seedY - scale * 0.53) / h];
      travel = Math.max(0, y + grid.height - h + 54);
      const radius = Math.min(0.45 * w, heroH * 0.46);
      const workCrown = Math.max(y - 18, h * .31);
      const stacked = mobile || w <= 980;
      const filterFloor = stacked ? rect('.filters').bottom - archive.top : 0;
      // Each stage supplies a left and right backbone. Child branches are regrown
      // from their joint coordinates, so the entire tree remains connected.
      routes = [-1, 1].map((sign) => {
        const edge = sign === 1 ? w : 0,
          outer = edge + sign * 0.13 * U;
        // Specify the margin in projected screen coordinates. Compensate for
        // perspective so the same branches stay clear of the type at any aspect.
        const left = sign < 0;
        const margin = (points) => curve(points.map(([x, y, z]) => {
          const depth = 1 - z / camera.position.z;
          return [C + (edge - sign * x - C) * depth, h / 2 + (y - h / 2) * depth, z];
        }));
        const inset = Math.min(w * .045, U * .085);
        const reach = mobile ? w * .105 : Math.min(archive.width * .21, h * .36);
        const crown = mobile ? .07 * h : Math.max(.075 * h, B - photo.height * .56);
        return [
          curve([
            [outer, H + radius * 0.83, -85],
            [edge - sign * U * 0.065, H - 0.08 * radius, -54],
            [C + sign * radius * 0.84, H - radius * 0.73, -39],
            [C + sign * radius * 0.4, H - radius * 0.93, 4],
            [C + sign * radius * 0.11, H - radius * 1.02, 60],
          ]),
          margin(left ? [
            [-inset, h * .96, -80], [inset * .32, h * .73, -52],
            [inset * .18, h * .53, -18], [inset * .64, h * .37, 5],
            [reach * .65, workCrown, 19],
          ] : [
            [-inset, workCrown * .54, -94], [inset * .26, workCrown + .055 * U, -56],
            [inset * .46, h * .48, -22], [inset * .36, h * .72, 0],
            [reach * .82, h * .89, 16],
          ]),
          margin(left ? [
            [-inset * .58, h * 1.12, -74], [inset * .47, h * .91, -37],
            [inset, h * .79, -14], [reach * .56, h * .7, 4],
            [reach, h * .65, 24],
          ] : [
            [-inset, filterFloor - h * .08, -96], [inset * .37, filterFloor + h * .12, -52],
            [inset * .29, h * .36 + filterFloor * .54, -26], [inset * .71, h * .53 + filterFloor * .25, 0],
            [inset * 1.26, h * .61, 19],
          ]),
          margin(left ? [
            [-inset, h * .91, -87], [inset * .36, B + photo.height * .13, -54],
            [inset * .94, B - photo.height * .29, -19], [A * .5, crown, 5],
            [A * .98, crown - .013 * h, 16],
          ] : [
            [-inset, -h * .06, -111], [inset * .53, h * .09, -72],
            [inset * 1.1, h * .17, -45], [reach * .66, h * .21, -15],
            [reach * .8, h * .19, 8],
          ]),
          margin(left ? [
            [-inset, -h * .11, -80], [inset * .46, h * .1, -53],
            [inset * 1.21, h * .21, -16], [reach * .59, h * .25, 0],
            [reach * 1.1, h * .23, 19],
          ] : [
            [-inset, h * 1.09, -77], [inset * .48, h * .81, -47],
            [inset * .38, h * .64, -22], [inset * 1.04, h * .45, 2],
            [reach * .85, h * .31, 19],
          ]),
        ];
      });
      // Cache the curved flight paths at layout time. Each individual leaf keeps
      // its position along the same path when the scroll direction changes.
      tracks = Array.from({ length: 5 }, () => []);
      for (let j = 0; j <= 360; j++) {
        const u = j / 360,
          a = tau * u,
          sin = Math.sin(a),
          cos = Math.cos(a);
        tracks[0].push(new V(C + cos * radius * 0.89, H + (sin * 0.83 + cos * 0.14) * radius, 90 * sin));
        tracks[1].push(
          rows > 1
            ? new V(C + cos * w * 0.46, y + grid.height / 2 + Math.sin(2 * a) * grid.height * .53, 105 * sin)
            : new V(C + sin * grid.width * 0.54, y + ch * (0.5 + 0.62 * Math.sin(2 * a)), 115 * cos),
        );
        tracks[2].push(
          new V(
            X + U * (mobile ? 0.16 : 0.2) * Math.sin(2 * a),
            Y + U * (mobile ? 0.095 : 0.22) * sin,
            105 * cos,
          ),
        );
        tracks[3].push(
          new V(A + cos * photo.width * 0.64, B + photo.height * (sin * 0.44 + cos * 0.17), 85 * sin),
        );
        tracks[4].push(
          new V(
            seedX + scale * cos * (1 + 0.11 * Math.sin(3 * a)),
            seedY + scale * (0.8 * sin - 0.45 + 0.17 * cos),
            105 * sin,
          ),
        );
      }
      targets = [
        [0.74, 0.06],
        [0.54, 0.08],
        [0.45, 0.06],
        [0.41, 0.02],
        [seedX / w + 0.075, 0.04],
      ];
      path.clear();
      Object.assign(pose, { stage: 0, rise: 0, depth: 0 });
      // Hold the first forest pose until the opening has fully receded.
      let last = $('#home').offsetTop;
      function frame(at, stage, depth, rise = travel) {
        const duration = Math.max(0.01, at - last);
        path.to(pose, { stage, depth, rise, duration, ease: 'sine.inOut' }, last);
        last += duration;
      }
      frame(scrollY + work.top, 1, 1, 0);
      if (travel) frame(scrollY + work.top + travel, 1, 1.3);
      frame(scrollY + archive.top, 2, 2);
      if (scrollY + about.top - h * 0.78 > last) frame(scrollY + about.top - h * 0.78, 2, 2.65);
      frame(scrollY + about.top, 3, 3.1);
      const end = document.documentElement.scrollHeight - h;
      frame(end, 4, 4);
      path.invalidate().progress(clamp(scrollY / end));
    }

    let step, blend, warmth, archiveWeight, px, py;
    function morph(to, from, next) {
      to.lerpVectors(from, next, blend);
      to.y -= pose.rise * Math.max(0, 1 - Math.abs(pose.stage - 1));
      return to;
    }
    const tmp = new V();
    function fly(out, u) {
      const index = (u % 1) * 360,
        j = Math.floor(index);
      morph(out, tracks[step][j], tracks[step + 1][j]);
      morph(tmp, tracks[step][j + 1], tracks[step + 1][j + 1]);
      out.lerp(tmp, index - j);
    }
    function grow(t) {
      const U = unit;
      const edge = uniforms.clearing.value;
      const size = mix(mobile ? 6 : 11, mobile ? 7 : 21, edge);
      // Start with enough branch length to carry the opening clusters.
      const growth = mix(.66, 1, intro.growth);
      const release = 1 - edge * (mobile ? .42 : .23);
      for (const limb of limbs) {
        if (limb === stem) continue;
        const { side, level, parent, bend, attach, spine } = limb;
        const s = routes[side > 0 ? 1 : 0];
        const length =
          U * (level === 1 ? 0.145 : 0.073) * (0.67 + 0.65 * bend) * release;
        const extent =
          clamp(growth * 1.6 - level * 0.28) *
          (0.93 + 0.07 * archiveWeight) *
          (parent ? clamp((parent.growth - attach / steps) * 14) : 1);
        const base = parent?.spine[attach];
        const angle = side * (0.49 + bend * 1.07) + 0.15 * Math.sin(t * 0.41 + bend * 8);
        for (let j = 0; j <= steps; j++) {
          const v = spine[j],
            q = j / steps;
          if (!parent) {
            v.lerpVectors(s[step][j], s[step + 1][j], blend);
            v.y -= archiveWeight * (pose.depth - 2) * U * (side === 1 ? .13 : .055);
            v.x += px * (14 - edge * 8 * (1 - q)) + q * 5 * Math.sin(t * 0.27 + j * 0.37);
            v.x += edge * (1 - q) * Math.sin(j * 1.24 + side) * (mobile ? 1.5 : 4);
            v.y += py * 11 + q * 5 * Math.cos(t * 0.38 + side);
          } else {
            const dist = length * q * extent;
            v.set(
              base.x + dist * (Math.sin(angle) + 0.11 * Math.sin(q * 6 + bend * 7)),
              base.y - dist * (Math.cos(angle) + 0.14 * Math.sin(q * 5 + side)),
              base.z + dist * (bend - 0.46),
            );
          }
        }
        limb.growth = extent;
        writeLimb(limb, size * [1, 0.33, 0.102][level] * release, extent);
      }
      for (const { rock, dx, size } of rocks) {
        rock.visible = warmth > 0.01;
        rock.scale
          .set(scale * 0.105 * size, scale * 0.05 * size, scale * 0.14 * size)
          .multiplyScalar(warmth);
        rock.position.set(
          seedX + dx * scale * 1.29 + px * 11,
          seedY + scale * (0.32 + 0.15 * Math.sin(dx * 23) + size * 0.06) + (1 - warmth) * scale,
          dx * 44,
        );
      }
      for (let j = 0; j <= steps; j++) {
        const u = j / steps;
        stem.spine[j].set(
          seedX + scale * (0.08 * Math.sin(u * 5) + 0.037 * Math.sin(t * 0.86) * u) + px * 11,
          seedY + scale * (0.14 + (1 - warmth) - u * 0.82 * warmth),
          40,
        );
      }
      writeLimb(stem, scale * 0.031 * warmth, 1);
    }
    const pos = new V(),
      tangent = new V();
    function attract(v, k) {
      const dx = pointer.x - v.x,
        dy = pointer.y - v.y;
      const dist = (dx * dx + dy * dy) / (unit * unit * 0.047);
      if (dist < 6) {
        const force = Math.exp(-dist) * pointer.power * (pointer.pull * 0.61 - 0.11) * k;
        v.x += dx * force;
        v.y += dy * force;
      }
    }
    function bloom(t) {
      const flowering = mobile ? compactBloom : fullBloom;
      const coverage = .225 + smooth((pose.stage - .36) / .81) * .1 + .065 * warmth;
      let index = 0;
      function blossom(limb, node, scaleFactor, color, age) {
        const open = smooth((age - .025) / .105);
        // Keep flowers rooted in the foliage as the branches move outwards.
        const growth = limb === stem ? warmth : smooth((limb.growth - node / steps) * 7);
        const size = (mobile ? 11 : 16) * scaleFactor * (.82 + .27 * limb.bend) * growth
          * smooth(age / .046) * (.48 + .52 * open) * (limb === stem ? 1 : 1 - .22 * uniforms.clearing.value);
        if (size < .1) return;
        transform.position.copy(limb.spine[node]);
        transform.position.z += 12;
        const phase = node + limb.bend * tau;
        const sway = .08 * Math.sin(t * 1.15 + phase);
        for (let k = 0; k < 5; k++) {
          const angle = k * tau / 5 + phase + sway;
          transform.rotation.set(.32 * limb.side + sway + .29 * Math.sin(phase), .48 * Math.cos(phase), angle, 'XYZ');
          transform.rotateY(-1.12 * (1 - open) - .13 * Math.sin(angle * 3));
          transform.scale.set(size * (1 + .08 * Math.sin(angle * 3)), size * (.56 + .44 * open), size);
          transform.updateMatrix();
          petals.setColorAt(index, color);
          petals.setMatrixAt(index++, transform.matrix);
        }
      }
      for (let i = 0; i < flowering.length; i++) {
        const age = coverage - i / flowering.length;
        if (age <= 0) break;
        const { limb, node, size, color } = flowering[i];
        blossom(limb, node, size, color, age);
      }
      if (warmth > 0) blossom(stem, steps, 1, colors[3], warmth * .2);
      // Detached petals follow the existing leaf paths, in the same draw call.
      for (let i = 0; i < (mobile ? 3 : 5); i++) {
        const { u, v, q } = samples[500 + i];
        const size = (mobile ? 8 : 12) * (.6 + .4 * v) * smooth((pose.stage - .55 - .45 * q) * 3);
        if (size < .25) continue;
        fly(transform.position, u + .026 * t);
        transform.position.x += (q - .5) * unit * .2;
        transform.position.y += 17 * Math.sin(t + u * tau);
        transform.rotation.set(t * .55 + q, Math.sin(t + v), t * .35 + u * tau);
        transform.scale.setScalar(size);
        transform.updateMatrix();
        petals.setColorAt(index, colors[i]);
        petals.setMatrixAt(index++, transform.matrix);
      }
      petals.count = index;
      petals.instanceMatrix.needsUpdate = true;
      petals.instanceColor.needsUpdate = true;
    }
    function wind(t) {
      const limit = leafCount - 3;
      const attached = Math.floor(limit * 0.77);
      const release = smooth(1 - Math.abs(pose.stage - 3)) * .035;
      for (let i = 0; i < leafCount; i++) {
        const { u, v, z, q, r } = samples[i];
        const spin = t * (0.25 + 0.43 * v) + q * tau;
        let len = (mobile ? 22 : 34) * (0.36 + v ** 2 * 1.23);
        let angle = Math.sin(spin) * 1.1 + q * 6;
        if (i >= limit) {
          const k = i - limit,
            n = k === 0 ? 12 : k === 1 ? 15 : 18;
          pos.copy(stem.spine[n]);
          angle = [-2.63, -0.61, -1.83][k] + 0.07 * Math.cos(t * 1.24 + k);
          len = scale * (k === 2 ? 0.29 : 0.53) * smooth((warmth - 0.15 * k) * 1.3);
        } else if (i < attached) {
          const limb = limbs[i % (limbs.length - 1)];
          const j = Math.floor(6 + r * 12);
          pos.copy(limb.spine[j]);
          pos.z += 3;
          angle = limb.side < 0 ? Math.PI + 0.89 * q : -1.4 * q;
          angle += Math.sin(spin) * 0.3;
          len *= smooth((limb.growth - j / steps + 0.12) * 7);
          if (release > 0) {
            const start = transform.position.copy(pos);
            fly(pos, u + t * (0.009 + z * 0.012));
            pos.lerp(start, 1 - release * (0.44 + 0.56 * r));
            angle += release * Math.sin(spin * 0.36) * 1.7;
            len *= 1 - release * 0.44;
          }
          len *= 1 - .22 * smooth((pose.stage - .18) / .8);
        } else {
          fly(pos, u + t * (0.011 + z * 0.014));
          pos.x += (q - 0.5) * unit * 0.22;
          pos.y += (r - 0.5) * unit * 0.23 + Math.sin(spin) * 12;
          pos.z += (v - 0.52) * unit * 0.39;
          pos.x += px * (22 + pos.z * 0.14);
          pos.y += py * (19 + pos.z * 0.15);
          len *= 0.63 * intro.growth * (1 - smooth((pose.stage - q * .38) / .55) * (r < .075 ? .52 : 1));
          attract(pos, 1);
        }
        transform.position.copy(pos);
        transform.rotation.set(
          Math.sin(spin) * 0.76,
          i >= limit ? 0.1 : Math.sin(spin * 0.7) * 0.87,
          angle,
          'ZXY',
        );
        transform.scale.setScalar(Math.max(0.001, len));
        transform.updateMatrix();
        leaves.setMatrixAt(i, transform.matrix);
      }
      leaves.instanceMatrix.needsUpdate = true;
    }
    function dust(t) {
      for (let j = 0; trail.visible && j <= 180; j++) {
        const u = j / 180;
        fly(pos, u);
        const x = pos.x + Math.sin(t * 0.46 + tau * u * 3) * 7;
        const y = pos.y + Math.cos(t * 0.4 + tau * u * 4) * 8;
        fly(tangent, u + 0.002);
        const angle = Math.atan2(tangent.y - pos.y, tangent.x - pos.x) + Math.PI * 0.5;
        const fx = Math.cos(angle) * 7,
          fy = Math.sin(angle) * 7;
        ribbon.setXYZ(2 * j, x - fx, y - fy, pos.z);
        ribbon.setXYZ(2 * j + 1, x + fx, y + fy, pos.z);
      }
      if (trail.visible) ribbon.needsUpdate = true;
      const attr = motes.geometry.attributes.position;
      const active = Math.floor(count * (1 - .82 * uniforms.clearing.value));
      motes.geometry.setDrawRange(0, active);
      for (let i = 0; i < active; i++) {
        const { u, v, z, q, r } = samples[i];
        const a = q * tau + t * (0.24 + z * 0.46);
        if (i < active * 0.42) {
          // Ambient pollen rises through the whole view at different depths.
          pos.set(
            w * u + Math.sin(a) * 26,
            h * ((v + 1 - ((t * (0.004 + 0.009 * r) + pose.depth * 0.08) % 1)) % 1),
            (z - 0.5) * unit * 0.52,
          );
        } else {
          fly(pos, u + t * (0.017 + 0.015 * q));
          const spread = i % 3 === 1 ? 0.01 : 0.1;
          pos.x += (r - 0.5) * unit * spread + Math.sin(a) * 6;
          pos.y += (q - 0.5) * unit * spread + Math.cos(a) * 5;
          pos.z += (z - 0.5) * 102;
          if (archiveWeight > 0) {
            const limb = limbs[i % (limbs.length - 1)];
            const j = ((u + t * 0.081) % 1) * steps,
              k = Math.floor(j);
            tmp.lerpVectors(limb.spine[k], limb.spine[k + 1], j - k);
            tmp.x += (z - 0.5) * 24;
            tmp.y += (q - 0.5) * 22;
            tmp.z += 7;
            pos.lerp(tmp, archiveWeight * 0.89);
          }
          if (warmth > 0 && i % 4 === 0) {
            tmp.set(seedX + scale * (r - 0.5) * 0.53, seedY - scale * (0.18 + q * 0.6), 55);
            pos.lerp(tmp, warmth);
          }
        }
        pos.x += px * (12 + pos.z * 0.12);
        pos.y += py * (12 + pos.z * 0.12);
        attract(pos, 1);
        if (i < 58 && pointer.burst > 0) {
          const d = (1 - pointer.burst) * unit * (0.08 + z * 0.32);
          tmp.set(pointer.x + Math.cos(a) * d, pointer.y + Math.sin(a) * d - d * 0.46, 15);
          pos.lerp(tmp, smooth(pointer.burst * 4));
        }
        attr.setXYZ(i, pos.x, pos.y, pos.z);
      }
      attr.needsUpdate = true;
    }

    let last = 0,
      next = 0,
      elapsed = 0,
      slow = 0,
      trigger;
    function draw(time) {
      if (time + 0.001 < next || !w || !h) return;
      // Keep the scene ready without drawing unseen frames behind the film.
      // Warm up before the first visible forest frame.
      if (elapsed > .15 && woodland.style.opacity === '0' && scrollY < window.innerHeight * .32) {
        last = time;
        return;
      }
      const interval = 1 / (mobile ? 30 : 60);
      next = (time - next >= interval ? time : next) + interval;
      const delta = time - last;
      last = time;
      elapsed += Math.min(0.065, delta);
      // Back off on sustained frame drops, ignoring startup and tab switches.
      if (elapsed > 2 && delta < 0.2) {
        slow = Math.max(0, slow + Math.min(2, delta / interval) - 1.2);
        if (slow > 22 && ratio > 0.82) {
          ratio = Math.max(0.8, ratio * 0.82);
          renderer.setPixelRatio(ratio);
          uniforms.dpr.value = ratio;
          count = Math.floor(count * 0.82);
          motes.geometry.setDrawRange(0, count);
          slow = 0;
        }
      }
      step = Math.min(3, Math.floor(pose.stage));
      blend = pose.stage - step;
      warmth = smooth((pose.stage - 3.15) / 0.85);
      archiveWeight = 1 - clamp(Math.abs(pose.stage - 2));
      uniforms.clearing.value = smooth((pose.stage - .045) / .82);
      trail.visible = uniforms.clearing.value < 1;
      moss.style.opacity = warmth * .86;
      px = pointer.power * (pointer.x / w - 0.5);
      py = pointer.power * (pointer.y / h - 0.5);
      moss.style.transform = 'translate3d(' + px * 11 + 'px,' + (1 - warmth) * scale + 'px,0)';
      plate.style.opacity = .93 - .08 * smooth(pose.stage);
      updateBotany(path.progress());
      uniforms.time.value = elapsed;
      uniforms.light.value = intro.light;
      uniforms.wave.value = pointer.wave;
      uniforms.stage.value = pose.stage;
      uniforms.sun.value[0] = mix(targets[step][0], targets[step + 1][0], blend) + px * 0.03;
      uniforms.sun.value[1] = mix(targets[step][1], targets[step + 1][1], blend) + py * 0.03;
      const openness = Math.max(0, 1 - Math.abs(pose.stage - 1));
      plate.style.transform =
        'translate3d(' +
        (-px * 9 + w * 0.016 * Math.sin(pose.depth * 1.8)) +
        'px,' +
        (-py * 9 + (2 - pose.depth) * h * 0.014) +
        'px,0) scale(' +
        (1.08 - 0.08 * openness) +
        ')';
      grow(elapsed);
      wind(elapsed);
      bloom(elapsed);
      dust(elapsed);
      renderer.render(scene, camera);
    }
    function playback() {
      gsap.ticker.remove(draw);
      if (trigger && !document.hidden && !dialog.open) gsap.ticker.add(draw);
    }
    const resizer = new ResizeObserver(() => ScrollTrigger.refresh());
    const modals = new MutationObserver(playback);
    function follow(e) {
      if (e.pointerType !== 'mouse') return;
      const card = e.target.closest('.feature');
      let x = e.clientX,
        y = e.clientY;
      if (card) {
        const rect = card.getBoundingClientRect();
        const dx = x - rect.left,
          dy = y - rect.top;
        if (Math.min(dx, rect.width - dx) < Math.min(dy, rect.height - dy))
          x = dx < rect.width / 2 ? rect.left - 8 : rect.right + 8;
        else y = dy < rect.height / 2 ? rect.top - 8 : rect.bottom + 8;
      }
      gsap.to(pointer, {
        x,
        y,
        power: 1,
        pull: card ? 1 : 0,
        duration: 0.74,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
    function release() {
      gsap.to(pointer, { power: 0, pull: 0, duration: 1, overwrite: 'auto' });
    }
    function pulse(e) {
      const item = e.target.closest('.catalogue a,.email');
      if (!item || item.contains(e.relatedTarget)) return;
      if (item.matches('.email')) {
        const r = item.getBoundingClientRect();
        pointer.x = e.clientX || r.left + r.width / 2;
        pointer.y = e.clientY || r.top;
        gsap.fromTo(
          pointer,
          { burst: 1 },
          { burst: 0, duration: 2.2, ease: 'power1.out', overwrite: 'auto' },
        );
      } else gsap.fromTo(pointer, { wave: 1 }, { wave: 0, duration: 1.8, ease: 'none', overwrite: 'auto' });
    }
    const heading = $('#contact h2');
    function start() {
      if (trigger) return;
      canvas.hidden = false;
      layout();
      trigger = ScrollTrigger.create({
        animation: path,
        start: 0,
        end: 'max',
        scrub: true,
        onRefreshInit: layout,
      });
      path.eventCallback('onUpdate', () => {
        const amount = smooth((pose.stage - 3.19) / 0.77);
        heading.style.opacity = amount;
        heading.style.transform = 'translateY(' + (1 - amount) * 26 + 'px)';
      });
      const opening = scrollY < h * 0.4;
      gsap.fromTo(
        intro,
        { light: opening ? 0 : 1, growth: opening ? 0 : 1 },
        { light: 1, duration: 3, ease: 'sine.inOut' },
      );
      gsap.to(intro, { growth: 1, duration: 3.5, ease: 'power2.inOut' });
      document.addEventListener('pointermove', follow, { passive: true });
      document.addEventListener('pointerleave', release);
      document.addEventListener('pointerover', pulse);
      document.addEventListener('focusin', pulse);
      document.addEventListener('visibilitychange', playback);
      resizer.observe($('main'));
      modals.observe(dialog, { attributes: true, attributeFilter: ['open'] });
      playback();
    }
    function stop() {
      canvas.hidden = true;
      if (!trigger) return;
      trigger.kill(false, true);
      trigger = null;
      playback();
      resizer.disconnect();
      modals.disconnect();
      document.removeEventListener('pointermove', follow);
      document.removeEventListener('pointerleave', release);
      document.removeEventListener('pointerover', pulse);
      document.removeEventListener('focusin', pulse);
      document.removeEventListener('visibilitychange', playback);
      gsap.killTweensOf([intro, pointer]);
      plate.style.transform = '';
      plate.style.opacity = '';
      moss.style.opacity = 0;
      heading.style.opacity = '';
      heading.style.transform = '';
    }
    function refreshLighting() {
      if (!trigger || !w || !h) return;
      next = 0;
      draw(gsap.ticker.time);
    }
    return { start, stop, refreshLighting };
  }
  let engine;
  function sync() {
    if (root.classList.contains('rm')) {
      engine?.stop();
      updateAtmosphere(true);
      return;
    }
    if (!engine) {
      const gl = canvas.getContext('webgl2', { alpha: true, antialias: true });
      if (!gl) return;
      engine = createForest(gl);
    }
    engine.start();
  }
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    engine?.stop();
  });
  canvas.addEventListener('webglcontextrestored', sync);
  window.addEventListener('portfolio-theme', () => {
    const covered = root.classList.contains('theme-switching');
    updateAtmosphere(covered || !engine || canvas.hidden);
    if (covered) engine?.refreshLighting();
  });
  // Copy the just-rendered frame before WebGL clears its drawing buffer.
  window.addEventListener('forest-snapshot', ({ detail }) => {
    if (canvas.hidden) return;
    engine.refreshLighting();
    detail.getContext('2d').drawImage(canvas, 0, 0);
  });
  window.addEventListener('portfolio-theme-motion', () => {
    if (theme.reduceMotion) updateAtmosphere(true);
  });
  window.addEventListener('portfolio-motion', sync);
  sync();
})();
