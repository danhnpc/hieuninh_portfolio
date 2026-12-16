/* Direction 02 mockup, V1 Pinboard. Classic script. No modules, no network requests beyond local media. */
(function () {
  'use strict';

  var ASSET = '../../../Editable%20Portfolio%20Website_files/';
  var STORE_KEY = 'h2.reduceMotion';
  var SITE = 'Ninh Phan Quang Hieu';
  var PLACEHOLDER = 'placeholder – to be supplied by owner';
  var TYPE_LABEL = { design: 'Design', AI: 'AI', project: 'Project' };
  var ARROWS = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];

  var root = document.documentElement;
  var main = document.getElementById('main');
  var statusEl = document.getElementById('status');
  var filterBar = document.getElementById('filter');
  var filterButtons = document.getElementById('filter-buttons');

  var state = { filter: 'all', previewSlug: null, pins: {} };
  var pendingReveal = [];

  function seq(prefix, from, to, ext) {
    var out = [];
    for (var i = from; i <= to; i++) out.push(prefix + i + ext);
    return out;
  }

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  // Catalogue entries. Names, types and descriptions are copied from projects-data.js.
  // Media paths are checked against disk. Frames, stills and videos are the files on disk.
  var PROJECTS = [
    {
      slug: 'afk-forever', name: 'AFK FOREVER', type: 'design',
      description: 'AFK FOREVER - FINAL AR BOOK',
      poster: 'Themenail/afk_forever.png', mode: 'scrub',
      frames: seq('AFK/', 1, 12, '.png'),
      videos: [{ src: 'Video/ARK.mp4' }], stills: []
    },
    {
      slug: 'cupid', name: 'Cupid', type: 'design',
      description: 'Cupid MV Lyrics',
      poster: 'Themenail/Cupid.jpg', mode: 'stills',
      videos: [{ src: 'Video/cupid.mp4' }], stills: seq('Cupid/', 1, 17, '.jpg')
    },
    {
      slug: 'tu-tu-final-animation', name: 'TỪ TỪ FINAL ANIMATION', type: 'design',
      description: 'Video animation storytelling through art.',
      poster: 'Themenail/tutu.png', mode: 'stills',
      videos: [{ src: 'Video/tutu.mp4' }], stills: []
    },
    {
      slug: 'heoro', name: 'Heoro', type: 'design',
      description: 'Video animation storytelling through art.',
      poster: 'Heoro/1.jpg', mode: 'reveal',
      frames: seq('Heoro/', 1, 15, '.jpg'),
      videos: [{ src: 'Video/heoro.mp4' }], stills: []
    },
    {
      slug: 'ai-generated-art-1', name: 'AI Generated Art #1', type: 'AI',
      description: 'Stunning, creative AI-generated artwork pushing visual boundaries.',
      poster: 'Themenail/ai-project-1.png', mode: 'stills',
      videos: [], stills: seq('AI/1/', 1, 11, '.png'),
      note: 'Wired catalogue media: the 11 images of aiList1 in projects-data.js (projectAI1). The audit note that this list is empty does not match the data file.'
    },
    {
      slug: 'neopets-faeries-fragments', name: 'Neopets Faeries Fragments', type: 'AI',
      description: 'AI-crafted visuals reimagining Neopets: Faerie Fragments’ magical world.',
      poster: 'Themenail/neopets.jpg', mode: 'stills',
      videos: [], stills: ['Neopets/4.jpg', 'Neopets/5.jpg'],
      note: 'Neopets videos on disk (1 to 3, 22 to 91 MB) are not embedded in this prototype.'
    },
    {
      slug: 'call-of-duty', name: 'Call of Duty', type: 'AI',
      description: 'AI-enhanced visuals reimagining Call of Duty: Mobile’s intense battles.',
      poster: 'Themenail/cod.jpg', mode: 'stills',
      videos: [{ src: 'COD/2.mp4' }], stills: ['COD/1.jpg']
    },
    {
      slug: 'horse-racing-solitaire', name: 'Horse Racing Solitaire', type: 'AI',
      description: 'AI-designed visuals for an immersive Horse Racing Solitaire game.',
      poster: 'Themenail/horse.jpg', mode: 'stills',
      videos: [{ src: 'Horse/1.mp4' }], stills: ['Horse/2.jpg']
    },
    {
      slug: 'pmsg', name: 'PMSG', type: 'project',
      description: 'PMSG - Premier design, supervision, and construction for bespoke interiors.',
      poster: 'Themenail/pmsg.png', mode: 'stills',
      videos: [{ src: 'Video/pmsg.mp4' }], stills: []
    },
    {
      slug: 'wedding-days', name: 'Wedding Days', type: 'project',
      description: 'Capturing love’s moments with elegant design.',
      poster: 'Wedding/1.jpg', mode: 'stills',
      videos: [{ src: 'Video/wedding.mp4' }], stills: seq('Wedding/', 1, 4, '.jpg')
    },
    {
      slug: 'bay-preschool', name: 'Bay Preschool', type: 'project',
      description: 'Presenting my work, skills and personal info.',
      poster: 'Themenail/baypreschool.jpg', mode: 'stills',
      flag: 'The description may be pasted copy. Do not rely on it.',
      videos: [{ src: 'Video/BayPreschool.mp4' }],
      stills: seq('BayPreschool/', 1, 6, '.jpg')
    },
    {
      slug: 'shegan', name: 'SHEGAN', type: 'project',
      description: 'Vegan cosmetics designed for healing and natural beauty.',
      poster: 'Themenail/shegan.png', mode: 'stills',
      videos: [{ src: 'Video/shegan1.mp4' }, { src: 'Video/shegan2.mp4' }, { src: 'Video/shegan3.mp4' }],
      stills: []
    },
    {
      slug: 'photo-project-1', name: 'Photo Project #1', type: 'project',
      description: 'Photography capturing unique, expressive moments.',
      poster: 'Themenail/photo-1.jpg', mode: 'stills',
      videos: [],
      stills: [
        'Photos/1/1.jpg', 'Photos/1/2.jpg', 'Photos/1/3.jpg', 'Photos/1/4.png', 'Photos/1/5.jpg',
        'Photos/1/6.jpg', 'Photos/1/7.jpg', 'Photos/1/8.jpg', 'Photos/1/9.jpg',
        'Photos/2/1.jpg', 'Photos/2/2.jpg', 'Photos/2/3.jpg', 'Photos/2/4.jpg', 'Photos/2/5.jpg'
      ]
    },
    {
      slug: 'kien-tre', name: 'Kiến Trẻ', type: 'project',
      description: 'Capturing joyful classroom moments for young learners.',
      poster: 'Themenail/KienTre.jpg', mode: 'stills',
      videos: [],
      stills: [
        'KienTre/1-min.jpg', 'KienTre/2-min.png', 'KienTre/3-min.jpg', 'KienTre/4-min.jpg',
        'KienTre/5-min.jpg', 'KienTre/6-min.png', 'KienTre/7-min.jpg', 'KienTre/8-min.jpg',
        'KienTre/9-min.jpg', 'KienTre/10-min.JPG', 'KienTre/11-min.jpg'
      ]
    }
  ];

  function bySlug(slug) {
    for (var i = 0; i < PROJECTS.length; i++) {
      if (PROJECTS[i].slug === slug) return PROJECTS[i];
    }
    return null;
  }

  function countType(t) {
    return PROJECTS.filter(function (p) { return p.type === t; }).length;
  }

  // Small DOM helper. Text is set with textContent, never innerHTML.
  function h(tag, props, kids) {
    var n = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = v;
        else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v === true ? '' : String(v));
      });
    }
    (kids || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return n;
  }

  function imgFail(ev) {
    var parent = ev.target.parentNode;
    if (parent) parent.classList.add('is-missing');
  }

  function say(msg) { statusEl.textContent = msg; }

  function reduced() { return root.getAttribute('data-motion') === 'reduce'; }

  function coarse() {
    return !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  }

  // Motion: OS preference, then data saver, then the stored visitor choice (inside try/catch).
  function initMotion() {
    var stored = null;
    try { stored = window.localStorage.getItem(STORE_KEY); } catch (e) { stored = null; }
    var osReduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var saveData = !!(navigator.connection && navigator.connection.saveData === true);
    var reduce = osReduce || saveData;
    if (stored === 'reduce') reduce = true;
    if (stored === 'full') reduce = false;
    root.setAttribute('data-motion', reduce ? 'reduce' : 'full');
  }

  function parseRoute() {
    var path = (window.location.hash || '#/').replace(/^#/, '');
    if (path === '' || path === '/') return { name: 'board' };
    if (path === '/work') return { name: 'list' };
    var m = /^\/work\/([a-z0-9-]+)$/.exec(path);
    if (m) {
      var p = bySlug(m[1]);
      if (p) return { name: 'detail', project: p };
    }
    return { name: 'notfound' };
  }

  function titleFor(route) {
    var part = 'Not found';
    if (route.name === 'board') part = 'Work';
    else if (route.name === 'list') part = 'Work list';
    else if (route.name === 'detail') part = route.project.name;
    return part + ' – ' + SITE + ' (mockup)';
  }

  function pin() {
    return {
      dx: clamp(Math.round((Math.random() * 2 - 1) * 12), -12, 12),
      dy: clamp(Math.round((Math.random() * 2 - 1) * 12), -12, 12),
      rot: clamp(Math.round((Math.random() * 4 - 2) * 10) / 10, -2, 2)
    };
  }

  function applyPin(li, o) {
    li.style.setProperty('--dx', o.dx + 'px');
    li.style.setProperty('--dy', o.dy + 'px');
    li.style.setProperty('--rot', o.rot + 'deg');
  }

  function cardFor(p) {
    if (!state.pins[p.slug]) state.pins[p.slug] = pin();
    var li = h('li', { class: 'card', 'data-type': p.type, 'data-slug': p.slug });
    applyPin(li, state.pins[p.slug]);
    li.appendChild(h('a', { class: 'card-link', href: '#/work/' + p.slug }, [
      h('span', { class: 'card-frame' }, [
        h('img', { src: ASSET + p.poster, alt: '', loading: 'lazy', decoding: 'async', onerror: imgFail })
      ]),
      h('span', { class: 'card-name', text: p.name }),
      h('span', { class: 'card-type', text: TYPE_LABEL[p.type] }),
      h('span', { class: 'caption', text: p.description })
    ]));
    return li;
  }

  function buildBoard() {
    var repinBtn = h('button', { type: 'button', class: 'btn', text: 'Re-pin cards', onclick: repin });
    return [
      h('h1', { class: 'display', id: 'page-title', tabindex: '-1', text: 'Work' }),
      h('div', { class: 'toolbar' }, [
        h('p', { class: 'intro', text: 'Projects pinned to a board. Hover or focus a card to read its description. On touch, tap once to preview and again to open.' }),
        repinBtn
      ]),
      h('ul', { class: 'board', id: 'board' }, PROJECTS.map(cardFor))
    ];
  }

  function repin() {
    $$('#board .card').forEach(function (li) {
      var slug = li.getAttribute('data-slug');
      state.pins[slug] = pin();
      applyPin(li, state.pins[slug]);
    });
    say('Cards re-pinned within the board.');
  }

  function buildList() {
    return [
      h('h1', { class: 'display', id: 'page-title', tabindex: '-1', text: 'Work list' }),
      h('p', { class: 'intro', text: 'The same projects as a plain list. Every row is a link.' }),
      h('ol', { class: 'index' }, PROJECTS.map(function (p, i) {
        return h('li', { 'data-type': p.type }, [
          h('a', { href: '#/work/' + p.slug }, [
            h('span', { class: 'num', text: (i < 9 ? '0' : '') + (i + 1) }),
            h('span', { class: 'row-name', text: p.name }),
            h('span', { class: 'row-type', text: TYPE_LABEL[p.type] }),
            h('span', { class: 'row-desc', text: p.description })
          ])
        ]);
      }))
    ];
  }

  function navLinks() {
    return h('p', { class: 'crumb' }, [
      h('a', { href: '#/work', text: 'Back to work list' }),
      ' · ',
      h('a', { href: '#/', text: 'Back to pinboard' })
    ]);
  }

  // Video entry: poster and a button. The video element exists only after the visitor presses play.
  function videoBlock(p, v, k, total) {
    var label = 'Play video – ' + p.name + (total > 1 ? ' (' + k + ' of ' + total + ')' : '');
    var slot = h('div', { class: 'video-slot' }, [
      h('img', { class: 'poster', src: ASSET + p.poster, alt: '', loading: 'lazy', decoding: 'async' }),
      h('button', { type: 'button', class: 'btn play', text: label, onclick: function () { startVideo(slot, p, v); } })
    ]);
    return h('div', { class: 'video-block' }, [
      slot,
      h('a', { class: 'file-link', href: ASSET + v.src, target: '_blank', rel: 'noopener', text: 'Open the video file' })
    ]);
  }

  function startVideo(slot, p, v) {
    while (slot.firstChild) slot.removeChild(slot.firstChild);
    var msg = h('p', { class: 'video-msg', role: 'status' });
    var source = h('source', { src: ASSET + v.src, type: 'video/mp4' });
    var video = h('video', { controls: true, preload: 'none', playsinline: true, poster: ASSET + p.poster });
    video.appendChild(source);
    slot.appendChild(video);
    slot.appendChild(msg);
    var fail = function () { msg.textContent = 'The video could not start. Use the file link below.'; };
    source.addEventListener('error', fail);
    var pr = video.play();
    if (pr && typeof pr.catch === 'function') pr.catch(fail);
  }

  function scrubBlock(p) {
    var n = p.frames.length;
    var cur = 1;
    var img = h('img', { src: ASSET + p.frames[0], alt: p.name + ' frame 1 of ' + n, decoding: 'async', onerror: imgFail });
    var readout = h('p', { class: 'frame-readout' });
    var range = h('input', { type: 'range', id: 'frame-range', min: '1', max: String(n), step: '1', value: '1' });
    var prev = h('button', { type: 'button', class: 'btn', text: 'Previous frame' });
    var next = h('button', { type: 'button', class: 'btn', text: 'Next frame' });

    function set(v) {
      cur = clamp(v, 1, n);
      img.setAttribute('src', ASSET + p.frames[cur - 1]);
      img.setAttribute('alt', p.name + ' frame ' + cur + ' of ' + n);
      range.value = String(cur);
      range.setAttribute('aria-valuetext', 'Frame ' + cur + ' of ' + n);
      prev.setAttribute('aria-disabled', String(cur === 1));
      next.setAttribute('aria-disabled', String(cur === n));
      readout.textContent = 'Frame ' + cur + ' of ' + n;
    }

    range.addEventListener('input', function () { set(Number(range.value)); });
    prev.addEventListener('click', function () { if (cur > 1) set(cur - 1); });
    next.addEventListener('click', function () { if (cur < n) set(cur + 1); });
    set(1);

    return h('section', null, [
      h('h2', { text: 'Frames' }),
      h('div', { class: 'frame-box' }, [img]),
      h('div', { class: 'scrub-controls' }, [
        h('label', { for: 'frame-range', text: 'Frame' }),
        range, prev, next
      ]),
      readout,
      h('p', { class: 'note', text: 'Frames 1 to 12 of the 49 AFK files on disk. Twelve were chosen for page weight.' })
    ]);
  }

  function setupReveal(figs) {
    if (reduced() || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.15 });
    figs.forEach(function (f) {
      f.classList.add('reveal');
      io.observe(f);
    });
  }

  function revealBlock(p) {
    var n = p.frames.length;
    var figs = p.frames.map(function (src, i) {
      return h('figure', { class: 'still' }, [
        h('img', { src: ASSET + src, alt: p.name + ', image ' + (i + 1) + ' of ' + n, loading: 'lazy', decoding: 'async', onerror: imgFail })
      ]);
    });
    pendingReveal = pendingReveal.concat(figs);
    return h('section', null, [
      h('h2', { text: 'Characters' }),
      h('div', { class: 'stills' }, figs),
      h('p', { class: 'note', text: 'With motion allowed, each frame fades in once on scroll. With Reduce motion on, all 15 frames show as a static grid.' })
    ]);
  }

  function stillsBlock(p) {
    var n = p.stills.length;
    return h('section', null, [
      h('h2', { text: 'Stills' }),
      h('div', { class: 'stills' }, p.stills.map(function (src, i) {
        return h('figure', { class: 'still' }, [
          h('img', { src: ASSET + src, alt: p.name + ', image ' + (i + 1) + ' of ' + n, loading: 'lazy', decoding: 'async', onerror: imgFail })
        ]);
      }))
    ]);
  }

  function buildDetail(p) {
    var out = [
      navLinks(),
      h('h1', { class: 'display', id: 'page-title', tabindex: '-1', text: p.name }),
      h('dl', { class: 'meta' }, [
        h('dt', { text: 'Type' }), h('dd', { text: TYPE_LABEL[p.type] }),
        h('dt', { text: 'Role' }), h('dd', { text: PLACEHOLDER }),
        h('dt', { text: 'Year' }), h('dd', { text: PLACEHOLDER }),
        h('dt', { text: 'Client' }), h('dd', { text: PLACEHOLDER })
      ]),
      h('p', { class: 'lede', text: p.description })
    ];
    if (p.flag) out.push(h('p', { class: 'flag', text: p.flag }));
    if (p.note) out.push(h('p', { class: 'note', text: p.note }));
    if (p.mode === 'scrub') out.push(scrubBlock(p));
    if (p.videos.length) {
      out.push(h('h2', { text: 'Video' }));
      p.videos.forEach(function (v, i) { out.push(videoBlock(p, v, i + 1, p.videos.length)); });
    }
    if (p.mode === 'reveal') out.push(revealBlock(p));
    else if (p.stills.length) out.push(stillsBlock(p));
    out.push(navLinks());
    return out;
  }

  function buildNotFound() {
    return [
      h('h1', { class: 'display', id: 'page-title', tabindex: '-1', text: 'Page not found' }),
      h('p', { text: 'This address does not match a page in the mockup.' }),
      h('p', null, [
        h('a', { href: '#/', text: 'Back to pinboard' }), ' · ', h('a', { href: '#/work', text: 'Back to work list' })
      ])
    ];
  }

  function setRoving(active) {
    $$('#board .card-link').forEach(function (a) {
      a.setAttribute('tabindex', a === active ? '0' : '-1');
    });
  }

  // Roving tabindex: exactly one visible card link is in the tab order.
  function ensureRoving() {
    var links = $$('#board .card-link');
    var visible = links.filter(function (a) { return !a.parentNode.hidden; });
    var active = visible.filter(function (a) { return a.getAttribute('tabindex') === '0'; })[0] || visible[0];
    if (active) setRoving(active);
  }

  function applyFilter(announce) {
    var f = state.filter;
    $$('#main [data-type]').forEach(function (item) {
      item.hidden = !(f === 'all' || item.getAttribute('data-type') === f);
    });
    ensureRoving();
    if (announce) {
      say(f === 'all'
        ? 'Showing all ' + PROJECTS.length + ' projects.'
        : 'Showing ' + countType(f) + ' projects: ' + TYPE_LABEL[f] + '.');
    }
  }

  function setFilter(value) {
    state.filter = value;
    $$('#filter-buttons button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === value));
    });
    applyFilter(true);
  }

  function buildFilters() {
    var opts = [
      ['all', 'All', PROJECTS.length],
      ['design', 'Design', countType('design')],
      ['AI', 'AI', countType('AI')],
      ['project', 'Project', countType('project')]
    ];
    opts.forEach(function (o) {
      filterButtons.appendChild(h('button', {
        type: 'button',
        class: 'btn',
        'data-filter': o[0],
        'aria-pressed': String(state.filter === o[0]),
        text: o[1] + ' (' + o[2] + ')',
        onclick: function () { setFilter(o[0]); }
      }));
    });
  }

  function syncToggles() {
    var r = parseRoute().name;
    var listOn = r === 'list' || r === 'detail';
    $$('[data-toggle="list"]').forEach(function (b) { b.setAttribute('aria-pressed', String(listOn)); });
    $$('[data-toggle="motion"]').forEach(function (b) { b.setAttribute('aria-pressed', String(reduced())); });
    $$('[data-toggle="palette"]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(root.getAttribute('data-palette') === 'night'));
    });
  }

  function render(opts) {
    opts = opts || {};
    var route = parseRoute();
    var nodes;
    if (route.name === 'board') nodes = buildBoard();
    else if (route.name === 'list') nodes = buildList();
    else if (route.name === 'detail') nodes = buildDetail(route.project);
    else nodes = buildNotFound();

    while (main.firstChild) main.removeChild(main.firstChild);
    nodes.forEach(function (n) { main.appendChild(n); });

    filterBar.hidden = route.name !== 'board' && route.name !== 'list';
    document.title = titleFor(route);
    if (route.name === 'board' || route.name === 'list') applyFilter(false);
    if (pendingReveal.length) {
      setupReveal(pendingReveal);
      pendingReveal = [];
    }
    syncToggles();
    if (opts.focus) {
      var t = document.getElementById('page-title');
      if (t) t.focus({ preventScroll: true });
    }
  }

  // Touch: first tap previews the card, a second tap on the same card opens it.
  // Keyboard (detail 0) and fine pointers navigate at once.
  function onMainClick(e) {
    var a = e.target && e.target.closest ? e.target.closest('.card-link') : null;
    if (!a || !coarse() || e.detail === 0) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    var slug = a.parentNode.getAttribute('data-slug');
    if (state.previewSlug === slug) return;
    e.preventDefault();
    state.previewSlug = slug;
    $$('#board .card').forEach(function (li) {
      li.classList.toggle('is-previewed', li.getAttribute('data-slug') === slug);
    });
    say('Preview shown. Tap again to open.');
  }

  function onBoardKey(e) {
    var a = e.target && e.target.closest ? e.target.closest('#board .card-link') : null;
    if (!a || ARROWS.indexOf(e.key) === -1) return;
    var visible = $$('#board .card-link').filter(function (x) { return !x.parentNode.hidden; });
    var i = visible.indexOf(a);
    if (i < 0) return;
    var t;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') t = Math.min(i + 1, visible.length - 1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') t = Math.max(i - 1, 0);
    else if (e.key === 'Home') t = 0;
    else t = visible.length - 1;
    e.preventDefault();
    setRoving(visible[t]);
    visible[t].focus();
  }

  function onFocusIn(e) {
    if (e.target && e.target.matches && e.target.matches('#board .card-link')) setRoving(e.target);
  }

  function onToggle(e) {
    var kind = e.currentTarget.getAttribute('data-toggle');
    if (kind === 'list') {
      var r = parseRoute().name;
      window.location.hash = r === 'board' ? '#/work' : (r === 'list' ? '#/' : '#/work');
    } else if (kind === 'palette') {
      if (root.getAttribute('data-palette') === 'night') root.removeAttribute('data-palette');
      else root.setAttribute('data-palette', 'night');
      syncToggles();
    } else if (kind === 'motion') {
      var next = reduced() ? 'full' : 'reduce';
      root.setAttribute('data-motion', next);
      try { window.localStorage.setItem(STORE_KEY, next); } catch (err) { /* storage blocked: default applies */ }
      say(next === 'reduce' ? 'Reduce motion on.' : 'Reduce motion off.');
      if (parseRoute().name === 'detail') render({ focus: false });
      syncToggles();
    }
  }

  function init() {
    initMotion();
    buildFilters();
    $$('[data-toggle]').forEach(function (b) { b.addEventListener('click', onToggle); });
    main.addEventListener('click', onMainClick);
    main.addEventListener('keydown', onBoardKey);
    main.addEventListener('focusin', onFocusIn);
    window.addEventListener('hashchange', function () {
      state.previewSlug = null;
      render({ focus: true });
    });
    render({ focus: false });
  }

  init();
})();
