/* Direction 03 mockup. Standalone: no build, no fetch, works from file://.
   Project data is transcribed from Editable Portfolio Website_files/js/projects-data.js
   and creative-research/00-shared-content-audit.md. Descriptions are verbatim. */
(function () {
  "use strict";

  var ROOT = "../../../Editable%20Portfolio%20Website_files/";

  var THEME_KEY = "d03-theme";

  function asset(rel) { return ROOT + encodeURI(rel); }
  function seq(prefix, from, to, ext) {
    var out = [];
    for (var i = from; i <= to; i++) { out.push(prefix + i + "." + ext); }
    return out;
  }
  function fold(s) {
    return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
  }
  function slugify(s) { return fold(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }
  function fileName(rel) { return rel.split("/").pop(); }
  function safeDecode(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }

  // DATA-START
  var PROJECTS = [
    { name: "AFK FOREVER", type: "design", desc: "AFK FOREVER - FINAL AR BOOK",
      thumb: "Themenail/afk_forever.png", videos: ["Video/ARK.mp4"], images: seq("AFK/", 1, 49, "png") },
    { name: "Cupid", type: "design", desc: "Cupid MV Lyrics",
      thumb: "Themenail/Cupid.jpg", videos: ["Video/cupid.mp4"], images: seq("Cupid/", 1, 17, "jpg") },
    { name: "TỪ TỪ FINAL ANIMATION", type: "design", desc: "Video animation storytelling through art.",
      thumb: "Themenail/tutu.png", videos: ["Video/tutu.mp4"], images: [] },
    { name: "Heoro", type: "design", desc: "Video animation storytelling through art.",
      thumb: "Heoro/1.jpg", videos: ["Video/heoro.mp4"], images: seq("Heoro/", 1, 15, "jpg") },
    { name: "AI Generated Art #1", type: "AI", desc: "Stunning, creative AI-generated artwork pushing visual boundaries.",
      thumb: "Themenail/ai-project-1.png", videos: [], images: [], diskImages: seq("AI/1/", 1, 11, "png") },
    { name: "Neopets Faeries Fragments", type: "AI", desc: "AI-crafted visuals reimagining Neopets: Faerie Fragments' magical world.",
      thumb: "Themenail/neopets.jpg", videos: ["Neopets/1.mp4", "Neopets/2.mp4", "Neopets/3.mp4"], images: ["Neopets/4.jpg", "Neopets/5.jpg"] },
    { name: "Call of Duty", type: "AI", desc: "AI-enhanced visuals reimagining Call of Duty: Mobile's intense battles.",
      thumb: "Themenail/cod.jpg", videos: ["COD/2.mp4"], images: ["COD/1.jpg"] },
    { name: "Horse Racing Solitaire", type: "AI", desc: "AI-designed visuals for an immersive Horse Racing Solitaire game.",
      thumb: "Themenail/horse.jpg", videos: ["Horse/1.mp4"], images: ["Horse/2.jpg"] },
    { name: "PMSG", type: "project", desc: "PMSG - Premier design, supervision, and construction for bespoke interiors.",
      thumb: "Themenail/pmsg.png", videos: ["Video/pmsg.mp4"], images: [] },
    { name: "Wedding Days", type: "project", desc: "Capturing love's moments with elegant design.",
      thumb: "Wedding/1.jpg", videos: ["Video/wedding.mp4"], images: seq("Wedding/", 1, 4, "jpg") },
    { name: "Bay Preschool", type: "project", desc: "Presenting my work, skills and personal info.",
      thumb: "Themenail/baypreschool.jpg", videos: ["Video/BayPreschool.mp4"],
      images: ["BayPreschool/1.jpg", "BayPreschool/2.jpg", "BayPreschool/3.jpg", "BayPreschool/5.jpg", "BayPreschool/6.jpg"],
      flag: "The catalogue description for this project looks copy-pasted. It is shown verbatim and is not relied on." },
    { name: "SHEGAN", type: "project", desc: "Vegan cosmetics designed for healing and natural beauty.",
      thumb: "Themenail/shegan.png", videos: ["Video/shegan1.mp4", "Video/shegan2.mp4", "Video/shegan3.mp4"], images: [] },
    { name: "Photo Project #1", type: "project", desc: "Photography capturing unique, expressive moments.",
      thumb: "Themenail/photo-1.jpg", videos: [],
      images: seq("Photos/1/", 1, 9, "jpg").map(function (r) { return r === "Photos/1/4.jpg" ? "Photos/1/4.png" : r; })
        .concat(seq("Photos/2/", 1, 5, "jpg")) },
    { name: "Kiến Trẻ", type: "project", desc: "Capturing joyful classroom moments for young learners.",
      thumb: "Themenail/KienTre.jpg", videos: [],
      images: ["KienTre/1-min.jpg", "KienTre/2-min.png", "KienTre/3-min.jpg", "KienTre/4-min.jpg", "KienTre/5-min.jpg",
               "KienTre/6-min.png", "KienTre/7-min.jpg", "KienTre/8-min.jpg", "KienTre/9-min.jpg", "KienTre/10-min.JPG",
               "KienTre/11-min.jpg"] }
  ];
  // DATA-END

  PROJECTS.forEach(function (p) { p.slug = slugify(p.name); });
  var FEATURED = ["ai-generated-art-1", "heoro", "neopets-faeries-fragments", "afk-forever"];
  var TYPES = ["design", "AI", "project"];

  function bySlug(slug) {
    for (var i = 0; i < PROJECTS.length; i++) { if (PROJECTS[i].slug === slug) { return PROJECTS[i]; } }
    return null;
  }
  // Small DOM helper. Strings become text nodes; function values become listeners.
  function h(tag, attrs, kids) {
    var node = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) { return; }
      if (k === "class") { node.className = v; }
      else if (k.indexOf("on") === 0 && typeof v === "function") { node.addEventListener(k.slice(2), v); }
      else { node.setAttribute(k, v === true ? "" : String(v)); }
    });
    (kids === undefined ? [] : [].concat(kids)).forEach(function (c) {
      if (c === null || c === undefined || c === false) { return; }
      node.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
    });
    return node;
  }

  var main = document.getElementById("main");
  var lbDialog = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-cap");
  var lbPrev = lbDialog.querySelector(".lb-prev");
  var lbNext = lbDialog.querySelector(".lb-next");
  var lbItems = [];
  var lbIndex = 0;
  var lbTrigger = null;
  var afterRender = null;
  var listState = { type: "all", q: "" };

  /* Lightbox: native dialog, prev/next buttons, ArrowLeft/ArrowRight, Esc closes, focus returns to trigger. */
  function showLb() {
    var it = lbItems[lbIndex];
    lbImg.src = asset(it.rel);
    lbImg.alt = it.alt;
    lbCap.textContent = it.cap + " (" + (lbIndex + 1) + " / " + lbItems.length + ")";
    lbPrev.hidden = lbItems.length < 2;
    lbNext.hidden = lbItems.length < 2;
  }
  function openLightbox(items, index, trigger) {
    lbItems = items;
    lbIndex = index;
    lbTrigger = trigger;
    showLb();
    if (typeof lbDialog.showModal === "function") { lbDialog.showModal(); }
    else { lbDialog.setAttribute("open", ""); }
  }
  function stepLb(d) {
    lbIndex = (lbIndex + d + lbItems.length) % lbItems.length;
    showLb();
  }
  lbDialog.querySelector(".lb-close").addEventListener("click", function () { lbDialog.close(); });
  lbPrev.addEventListener("click", function () { stepLb(-1); });
  lbNext.addEventListener("click", function () { stepLb(1); });
  lbDialog.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); stepLb(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); stepLb(1); }
  });
  lbDialog.addEventListener("click", function (e) { if (e.target === lbDialog) { lbDialog.close(); } });
  lbDialog.addEventListener("close", function () {
    lbImg.removeAttribute("src");
    if (lbTrigger && typeof lbTrigger.focus === "function") { lbTrigger.focus(); }
  });

  /* Shared pieces */
  function card(p) {
    return h("article", { class: "card" }, [
      h("a", { href: "#/work/" + p.slug }, [
        h("div", { class: "frame" }, h("img", { src: asset(p.thumb), alt: "", loading: "lazy" })),
        h("p", { class: "type" }, p.type),
        h("h2", null, p.name),
        h("p", { class: "desc" }, p.flag ? "School film and stills" : p.desc)
      ])
    ]);
  }
  function featCard(p) {
    return h("article", { class: "feat" }, [
      h("a", { href: "#/work/" + p.slug }, [
        h("div", { class: "frame" }, h("img", { src: asset(p.thumb), alt: "", loading: "lazy" })),
        h("h3", null, p.name)
      ]),
      h("p", { class: "type" }, p.type),
      h("p", { class: "desc" }, p.flag ? "School film and stills" : p.desc)
    ]);
  }
  function player(p, rel) {
    return h("figure", { class: "player" }, [
      h("video", { controls: true, preload: "none", playsinline: true, poster: asset(p.thumb), src: asset(rel) },
        "Your browser cannot play this video."),
      h("figcaption", { class: "player-cap" },
        p.name + " / Film " + (p.videos.indexOf(rel) + 1))
    ]);
  }
  function gallery(p, items, mode) {
    var lb = items.map(function (rel, i) {
      return { rel: rel, alt: p.name + " - image " + (i + 1) + " of " + items.length, cap: p.name + " - " + fileName(rel) };
    });
    var buttons = items.map(function (rel, i) {
      // Reserve the uncropped PNG dimensions before lazy loading.
      const dims = p.diskImages ? (i === 0 ? [1223,1530] : i === 5 ? [1260,1580] : [1536,1926]) : [];
      var btn = h("button", {
        type: "button", class: "open",
        "aria-label": "Open image " + (i + 1) + " of " + items.length + " in viewer",
        onclick: function (e) { openLightbox(lb, i, e.currentTarget); }
      }, h("img", { src: asset(rel), alt: "", loading: "lazy", decoding:"async", width:dims[0], height:dims[1] }));
      if (mode === "frames") { return btn; }
      return h("figure", { class: "fig" }, [btn,
        h("figcaption", null, "Image " + (i + 1) + " of " + items.length + " - " + fileName(rel))]);
    });
    return mode === "frames" ? h("div", { class: "frames" }, buttons) : h("div", { class: "stack-ai" }, buttons);
  }
  function mediaSummary(p) {
    var imgs = p.images.length ? p.images.length : (p.diskImages ? p.diskImages.length : 0);
    var s = p.videos.length + " video" + (p.videos.length === 1 ? "" : "s") + ", " +
      imgs + " image" + (imgs === 1 ? "" : "s");
    return s;
  }

  /* Views */
  const points = [
    ["design", "Design", "An AR book, vegan cosmetics and bespoke interiors. Explore AFK FOREVER, SHEGAN and PMSG.", "afk-forever", "Photoshop"],
    ["video", "Video Editing", "Animation in Heoro and TỪ TỪ, and a lyric video for Cupid.", "heoro", "Premiere Pro, After Effects, DaVinci Resolve"],
    ["ai", "AI", "Generated artwork and game visuals for Neopets Faeries Fragments.", "ai-generated-art-1", "Runway"],
    ["photo", "Photography", "Fourteen photographs in two groups.", "photo-project-1", "Lightroom"]
  ];
  function jump(element) {
    element.focus({preventScroll: true});
    element.scrollIntoView({behavior: document.documentElement.classList.contains("rm") ? "auto" : "smooth"});
  }
  function identity(step) {
    const stage = h("section", {class:"identity", "data-step":step || 1, "aria-label":"Portrait and disciplines"});
    const panel = h("div", {class:"annotation", id:"note-" + (step || "home")});
    const buttons = points.map(([id, label], i) => h("button", {
      type:"button", class:"point", "data-point":id, "aria-controls":panel.id,
      onclick: () => select(i === active ? -1 : i)
    }, [h("span", null, "0" + (i + 1)), label]));
    let active;
    function select(i) {
      active = i;
      buttons.forEach((button, index) => button.setAttribute("aria-expanded", String(i === index)));
      panel.hidden = i < 0;
      if (i < 0) return;
      const project = bySlug(points[i][3]);
      panel.replaceChildren(h("p", null, points[i][2]), h("a", {href:"#/work/" + project.slug}, project.name + " ↗"));
    }
    select(step === 5 ? 1 : 0);
    stage.onkeydown = e => {
      if (e.key === "Escape" && active >= 0) { buttons[active].focus(); select(-1); }
    };
    const advance = h("button", {class:"advance", onclick:() => {
      if (step) { location.hash = "#/work"; return; }
      if (stage.dataset.step === "5") jump(document.getElementById("selected"));
      else window.scrollTo({top:document.getElementById("intro").offsetHeight + innerHeight * .65, behavior:"smooth"});
    }}, step ? "View archive ↗" : "Reveal portrait ↓");
    stage.append(
      h("div", {class:"plate-index"}, [
        h("span", null, "01 / Portrait"),
        step ? h("a", {href:"#/"}, "Home ↗") : h("button", {onclick:() => jump(document.getElementById("selected"))}, "Skip to works ↘")
      ]),
      h("div", {class:"spread"}, [
        h("figure", {class:"portrait"}, [
          h("img", {src:asset("icon/avatar.jpg"), width:960, height:951, alt:"Portrait of Ninh Phan Quang Hieu in a denim jacket and round glasses"}),
          h("figcaption", null, "Fig. 01     /     HN")
        ]),
        h("div", {class:"signature"}, [
          h(step ? "h2" : "h1", {class:"name"}, ["Ninh Phan ", h("em", null, "Quang Hieu")]),
          h("div", {class:"notes"}, [h("div", {class:"markers"}, buttons), panel])
        ])
      ]),
      h("div", {class:"resolve"}, [h("span", null,"It is truly an honor to collaborate with you"), advance])
    );
    return stage;
  }
  function renderStoryboard() {
    return h("div", {class:"story"}, [h("h1", {class:"page-title"}, "Identity reveal")].concat(
      ["Quiet stage", "Portrait", "Name", "Disciplines", "Selected works"].map((title, i) =>
        h("article", null, [h("h2", {class:"label"}, "0" + (i+1) + " / " + title), identity(i+1)]))
    ));
  }
  function about() {
    return h("div", {class:"about-grid"}, [
      h("p", {class:"contact-line"}, "Ninh Phan Quang Hieu"),
      h("div", null, [
        h("p", null, "My work spans design, video editing and AI. Explore the archive for animation, photography and book design."),
        h("a", {href:asset("Ninh Phan Quang Hieu_CV.pdf"), target:"_blank", rel:"noopener"}, "View CV (PDF) ↗")
      ])
    ]);
  }
  function contact() {
    return h("div", {class:"contacts"}, [
      h("a", {class:"contact-line", href:"mailto:quanghieu7535@gmail.com"}, "quanghieu7535@gmail.com"),
      h("a", {href:"tel:0931804640"}, "0931 804 640")
    ]);
  }
  function renderHome() {
    const rest = PROJECTS.filter(p => !FEATURED.includes(p.slug));
    return h("div", null, [
      h("div", {id:"stage"}, identity()),
      h("section", {class:"section", id:"selected", tabindex:"-1"}, [
        h("h2", {class:"page-title"}, "Selected works"),
        h("div", {class:"featured"}, FEATURED.map(bySlug).map(featCard))
      ]),
      h("section", {class:"section"}, [
        h("h2", {class:"page-title"}, "From the archive"),
        h("div", {class:"archive-preview"}, rest.slice(0, 3).map(card)),
        h("a", {href:"#/work", class:"back"}, "All 14 projects ↗")
      ]),
      h("section", {class:"section"}, [
        h("h2", {class:"page-title"}, "Capabilities"),
        h("div", {class:"capabilities"}, points.map(([,label,,slug,tools]) =>
          h("a", {href:"#/work/" + slug}, [h("span",null,label), h("small",null,tools), "↗"])))
      ]),
      h("section", {class:"section"}, [h("h2", {class:"label"}, "About"), about()]),
      h("section", {class:"section"}, [h("h2", {class:"label"}, "Contact"), contact()])
    ]);
  }
  function renderListing() {
    listState = { type: "all", q: "" };
    afterRender = refreshListing;
    var chips = ["all"].concat(TYPES).map(function (t) {
      return h("button", {
        type: "button", class: "chip", "data-filter": t, "aria-pressed": "false",
        onclick: function () { listState.type = t; refreshListing(); }
      }, t === "all" ? "All" : t);
    });
    return h("div", null, [
      h("h1", { class: "page-title" }, "Work"),
      h("p", { class: "meta" }, "Browse 14 projects by category or search the archive."),
      h("div", { class: "controls" }, [
        h("div", { class: "chips", role: "group", "aria-label": "Filter by catalogue type" }, chips),
        h("input", {
          type: "search", id: "q", autocomplete: "off",
          "aria-label": "Search projects by name or description",
          placeholder: "Search name or description",
          oninput: function (e) { listState.q = e.target.value; refreshListing(); }
        })
      ]),
      h("p", { class: "meta", role: "status", id: "count" }, ""),
      h("div", { id: "results" })
    ]);
  }

  function resetListing() {
    listState = { type: "all", q: "" };
    var s = document.getElementById("q");
    if (s) { s.value = ""; }
    refreshListing();
  }

  function refreshListing() {
    var q = fold(listState.q.trim());
    var list = PROJECTS.filter(function (p) {
      var typeOk = listState.type === "all" || p.type === listState.type;
      var textOk = !q || fold(p.name + " " + p.desc).indexOf(q) !== -1;
      return typeOk && textOk;
    });
    var results = document.getElementById("results");
    results.textContent = "";
    if (list.length) {
      results.appendChild(h("div", { class: "grid" }, list.map(card)));
    } else {
      results.appendChild(h("div", { class: "empty" }, [
        h("p", null, "No projects match this filter."),
        h("p", { class: "meta" }, "Try another type or a shorter search. The catalogue still lists " + PROJECTS.length + " projects."),
        h("button", { type: "button", onclick: resetListing }, "Reset filters")
      ]));
    }
    document.getElementById("count").textContent = "Showing " + list.length + " of " + PROJECTS.length + " projects";
    document.querySelectorAll("[data-filter]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === listState.type));
    });
  }

  function renderDetail(p) {
    var parts = [
      h("header", { class: "detail-head" }, [
        h("div", null, [h("p", { class: "label" }, p.type), h("h1", null, p.name)]),
        h("div", null, [
          h("p", null, p.flag ? "Bay Preschool / Film and stills" : p.desc),
          h("dl", { class: "meta-table" }, [
            h("dt", null, "Catalogue type"), h("dd", null, p.type),
            h("dt", null, "Media"), h("dd", null, mediaSummary(p))

          ])
        ])
      ])
    ];
    if (p.slug === "ai-generated-art-1") {
      parts.push(h("section", { class: "section" }, [
        h("p", { class: "note-box" }, "Eleven images / Select any image to view the series."),
        gallery(p, p.diskImages, "stack")
      ]));
    } else if (p.slug === "afk-forever") {
      parts.push(h("section", { class: "section" }, [
        player(p, p.videos[0]),
        h("p", { class: "note-box" }, "Frame sequence / 49 stills"),
        gallery(p, p.images, "frames")
      ]));
    } else {
      var body = [];
      p.videos.forEach(function (v) { body.push(player(p, v)); });
      if (p.images.length) { body.push(gallery(p, p.images, "stack")); }
      parts.push(h("section", { class: "section" }, body));
    }

    const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
    const prev = PROJECTS[(PROJECTS.indexOf(p) + PROJECTS.length - 1) % PROJECTS.length];
    parts.push(h("nav", {class:"project-nav", "aria-label":"Project navigation"}, [
      h("a", {href:"#/work/" + prev.slug}, "← Previous"),
      h("a", {href:"#/work"}, "Back to all work"),
      h("a", {href:"#/work/" + next.slug}, "Next →")
    ]));
    return h("article", null, parts);
  }

  function renderNotFound() {
    return h("div", null, [
      h("h1", { class: "page-title" }, "Page not found"),
      h("p", null, [h("a", { href: "#/" }, "Back to home")])
    ]);
  }

  /* Router: hash routes #/, #/work, #/work/<slug>, #/about, #/contact */
  function setNav(base) {
    document.querySelectorAll(".site-nav a").forEach(function (a) {
      if (a.getAttribute("href") === "#" + base) { a.setAttribute("aria-current", "page"); }
      else { a.removeAttribute("aria-current"); }
    });
  }

  function route() {
    var parts = (location.hash || "#/").replace(/^#/, "").split("/").filter(Boolean).map(safeDecode);
    var view;
    var base = "/";
    var title = "Hieu Ninh";
    afterRender = null;
    if (parts.length === 0) {
      view = renderHome();
    } else if (parts[0] === "storyboard") {
      base = "/storyboard"; title = "Identity reveal"; view = renderStoryboard();
    } else if (parts[0] === "work" && parts.length === 1) {
      base = "/work"; title = "Work";
      view = renderListing();
    } else if (parts[0] === "work" && parts.length === 2 && bySlug(parts[1])) {
      var p = bySlug(parts[1]);
      base = "/work"; title = p.name;
      view = renderDetail(p);
    } else if (parts.length === 1 && parts[0] === "about") {
      base = "/about"; title = "About";
      view = h("div",null,[h("h1",{class:"page-title"},"About"),about()]);
    } else if (parts.length === 1 && parts[0] === "contact") {
      base = "/contact"; title = "Contact";
      view = h("div",null,[h("h1",{class:"page-title"},"Contact"),contact()]);
    } else {
      base = "";
      title = "Page not found";
      view = renderNotFound();
    }
    main.textContent = "";
    main.appendChild(view);
    window.setIntroActive(base === "/");
    if (afterRender) { afterRender(); }
    setNav(base);
    document.title = title + " - Direction 03 mockup";
  }

  function render(moveFocus) {
    if (lbDialog.open) lbDialog.close();
    route();
    if (moveFocus) {
      window.scrollTo(0, 0);
      if (document.getElementById("intro").hidden) main.focus({ preventScroll: true });
      else document.getElementById("introSkip").focus({ preventScroll:true });
    }
  }

  /* Palette switch: sets data-theme on <html> and aria-pressed on the buttons. */
  function setTheme(name) {
    document.documentElement.setAttribute("data-theme", name);
    document.querySelectorAll("[data-theme-set]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-theme-set") === name));
    });
    try { localStorage.setItem(THEME_KEY, name); } catch (e) { /* storage may be blocked on file:// */ }
  }
  document.querySelector(".theme-switch").addEventListener("click", function (e) {
    var b = e.target.closest("[data-theme-set]");
    if (b) { setTheme(b.getAttribute("data-theme-set")); }
  });
  var storedTheme = null;
  try { storedTheme = localStorage.getItem(THEME_KEY); } catch (e) { storedTheme = null; }
  setTheme(storedTheme === "dark" || storedTheme === "light" ? storedTheme : "light");

  /* Skip link: move focus to main without changing the hash. */
  document.querySelector(".skip").addEventListener("click", function (e) {
    e.preventDefault();
    jump(main);
  });

  window.addEventListener("hashchange", function () { render(true); });
  render(false);
})();



