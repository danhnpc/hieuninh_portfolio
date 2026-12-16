/* Direction 04 mockup. Standalone: opens from file://, no build, no fetch.
   Asset paths are relative to mockup/index.html. Catalogue text is copied from
   Editable Portfolio Website_files/js/projects-data.js (verbatim, curly apostrophes kept). */
(function () {
  "use strict";

  var ASSET = "../../../Editable%20Portfolio%20Website_files/";
  var app = document.getElementById("app");

  // size: feature | standard | compact (visual-system.md, card-size rules)
  // detail: "A" | "B" | "C" | null (null = catalogue card + fallback detail, no pattern built)
  var PROJECTS = [
    { slug: "afk-forever", name: "AFK FOREVER", type: "design",
      desc: "AFK FOREVER - FINAL AR BOOK", cats: ["motion"], size: "feature", detail: "A",
      thumb: "Themenail/afk_forever.png", video: "Video/ARK.mp4", poster: "Themenail/afk_forever.png",
      frames: range("AFK/", 1, 12, ".png"),
      mediaNote: "1 video; AFK/1–49 on disk, frames 1–12 shown in this mockup" },
    { slug: "cupid", name: "Cupid", type: "design",
      desc: "Cupid MV Lyrics", cats: ["motion"], size: "feature", detail: "A",
      thumb: "Themenail/Cupid.jpg", video: "Video/cupid.mp4", poster: "Themenail/Cupid.jpg",
      frames: range("Cupid/", 1, 6, ".jpg"),
      mediaNote: "1 video; Cupid/1–17 on disk, frames 1–6 shown in this mockup" },
    { slug: "tu-tu", name: "TỪ TỪ FINAL ANIMATION", type: "design",
      desc: "Video animation storytelling through art.", cats: ["motion"], size: "standard", detail: null,
      thumb: "Themenail/tutu.png", mediaNote: "1 video on disk (Video/tutu.mp4); video-only pattern not built" },
    { slug: "heoro", name: "Heoro", type: "design",
      desc: "Video animation storytelling through art.", cats: ["image", "motion"], size: "feature", detail: "B",
      thumb: "Heoro/1.jpg", video: "Video/heoro.mp4", poster: "Heoro/1.jpg",
      frames: range("Heoro/", 1, 15, ".jpg"),
      mediaNote: "1 video; Heoro/1–15 on disk (catalogue list repeats 12 and skips 13, mockup uses disk)" },
    { slug: "ai-generated-art-1", name: "AI Generated Art #1", type: "AI",
      desc: "Stunning, creative AI-generated artwork pushing visual boundaries.", cats: ["image"], size: "feature", detail: "B",
      thumb: "Themenail/ai-project-1.png", frames: range("AI/1/", 1, 11, ".png"),
      mediaNote: "11 images wired in the catalogue as aiList1 (AI/1/1-11.png, projectAI1); AI_2.png is on disk but not in the data list" },
    { slug: "neopets-faeries-fragments", name: "Neopets Faeries Fragments", type: "AI",
      desc: "AI-crafted visuals reimagining Neopets: Faerie Fragments’ magical world.", cats: ["image"], size: "standard", detail: null,
      thumb: "Themenail/neopets.jpg", mediaNote: "On disk: Neopets/1–3.mp4 and 4.jpg, 5.jpg; image pattern not built" },
    // Deliberately broken thumbnail: this filename does not exist. It exercises the fallback block.
    { slug: "call-of-duty", name: "Call of Duty", type: "AI",
      desc: "AI-enhanced visuals reimagining Call of Duty: Mobile’s intense battles.", cats: ["image"], size: "standard", detail: null,
      thumb: "Themenail/cod-TEST-BROKEN.jpg",
      mediaNote: "Thumbnail path is a deliberate test (real file on disk: Themenail/cod.jpg)" },
    { slug: "horse-racing-solitaire", name: "Horse Racing Solitaire", type: "AI",
      desc: "AI-designed visuals for an immersive Horse Racing Solitaire game.", cats: ["image"], size: "standard", detail: null,
      thumb: "Themenail/horse.jpg", mediaNote: "Thumbnail only; catalogue thumbnail path used" },
    { slug: "pmsg", name: "PMSG", type: "project",
      desc: "PMSG - Premier design, supervision, and construction for bespoke interiors.", cats: ["other"], size: "compact", detail: null,
      thumb: "Themenail/pmsg.png", mediaNote: "1 video on disk (Video/pmsg.mp4)", confirm: "Medium to confirm" },
    { slug: "wedding-days", name: "Wedding Days", type: "project",
      desc: "Capturing love’s moments with elegant design.", cats: ["photo"], size: "standard", detail: null,
      thumb: "Wedding/1.jpg", mediaNote: "Wedding/1–4 on disk (jpg and png variants); Video/wedding.mp4 on disk", confirm: "Medium to confirm" },
    { slug: "bay-preschool", name: "Bay Preschool", type: "project",
      desc: "Presenting my work, skills and personal info.", cats: ["other"], size: "compact", detail: null,
      thumb: "Themenail/baypreschool.jpg", mediaNote: "1 video on disk (Video/BayPreschool.mp4)", confirm: "Medium to confirm" },
    { slug: "shegan", name: "SHEGAN", type: "project",
      desc: "Vegan cosmetics designed for healing and natural beauty.", cats: ["other"], size: "standard", detail: null,
      thumb: "Themenail/shegan.png", mediaNote: "3 videos on disk (Video/shegan1–3.mp4)", confirm: "Medium to confirm" },
    { slug: "photo-project-1", name: "Photo Project #1", type: "project",
      desc: "Photography capturing unique, expressive moments.", cats: ["photo"], size: "feature", detail: "C",
      thumb: "Themenail/photo-1.jpg",
      frames: range("Photos/1/", 1, 9, ".jpg").map(fixPhoto1).concat(range("Photos/2/", 1, 5, ".jpg")),
      mediaNote: "Photos/1 (9 images) and Photos/2 (5 images) on disk" },
    { slug: "kien-tre", name: "Kiến Trẻ", type: "project",
      desc: "Capturing joyful classroom moments for young learners.", cats: ["photo"], size: "standard", detail: null,
      thumb: "Themenail/KienTre.jpg", mediaNote: "11 images on disk (KienTre/1–11); catalogue path is KienTre.JPG (case mismatch, see data issues)", confirm: "Medium to confirm" }
  ];

  var CATS = [
    { id: "motion", label: "Motion" },
    { id: "image", label: "Image & Illustration" },
    { id: "photo", label: "Photography" },
    { id: "other", label: "Project / Other" }
  ];

  function range(prefix, from, to, ext) {
    var out = [];
    for (var i = from; i <= to; i++) out.push(prefix + i + ext);
    return out;
  }
  // Photos/1/4 is a png on disk, the rest are jpg.
  function fixPhoto1(p) { return p === "Photos/1/4.jpg" ? "Photos/1/4.png" : p; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function src(p) { return ASSET + p; }
  function bySlug(s) { for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i].slug === s) return i; return -1; }
  function catLabel(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i].label; return id; }
  function catsText(p) { return p.cats.map(catLabel).join(" · "); }

  // Ordering: catalogue (default), A-Z, by category.
  function ordered(mode) {
    var copy = PROJECTS.slice();
    if (mode === "az") copy.sort(function (a, b) { return a.name.localeCompare(b.name); });
    if (mode === "cat") copy.sort(function (a, b) { return a.cats[0].localeCompare(b.cats[0]) || a.name.localeCompare(b.name); });
    return copy;
  }

  function thumbHtml(p) {
    // onerror swaps the image for the title block. The title and category are always shown in the card info below.
    return '<div class="thumb"><img src="' + esc(src(p.thumb)) + '" alt="" loading="lazy" ' +
      'onerror="this.parentNode.classList.add(\'fallback\');this.remove();">' +
      '<span class="fb-text">' + esc(p.name) + ' · ' + esc(catsText(p)) + ' · Image unavailable</span></div>';
  }

  function card(p) {
    var href = "#/work/" + p.slug;
    return '<article class="card ' + p.size + '">' +
      '<a class="hit" href="' + href + '" aria-label="' + esc(p.name + ', ' + catsText(p)) + '">' +
      thumbHtml(p) +
      '<div class="info">' +
      '<p class="caption">' + esc(catsText(p)) + '</p>' +
      '<h3 class="title">' + esc(p.name) + '</h3>' +
      '<p class="desc">' + esc(p.desc) + '</p>' +
      (p.confirm ? '<p class="flag">' + esc(p.confirm) + '</p>' : '') +
      '</div></a></article>';
  }

  function archiveView(state) {
    var list = ordered(state.order).filter(function (p) {
      return state.cat === "all" || p.cats.indexOf(state.cat) !== -1;
    });
    var filters = '<button type="button" data-cat="all" aria-pressed="' + (state.cat === "all") + '">All (' + PROJECTS.length + ')</button>' +
      CATS.map(function (c) {
        var n = PROJECTS.filter(function (p) { return p.cats.indexOf(c.id) !== -1; }).length;
        return '<button type="button" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' + esc(c.label) + ' (' + n + ')</button>';
      }).join("");
    var body = '<div class="' + (state.view === "grid" ? "grid" : "index") + '" id="archive-body">' +
      list.map(card).join("") + '</div>';
    return '<h1>Archive</h1>' +
      '<p class="lead">All 14 catalogue projects. Category labels are a proposal (see archive-taxonomy.md).</p>' +
      '<div class="archive-head">' +
      '<div class="controls" role="group" aria-label="Filter by category">' + filters + '</div>' +
      '<div class="controls">' +
      '<label for="order">Order</label>' +
      '<select id="order">' +
      '<option value="catalogue"' + (state.order === "catalogue" ? " selected" : "") + '>Catalogue order</option>' +
      '<option value="az"' + (state.order === "az" ? " selected" : "") + '>A–Z</option>' +
      '<option value="cat"' + (state.order === "cat" ? " selected" : "") + '>By category</option>' +
      '</select>' +
      '<div class="toggle" role="group" aria-label="Archive view">' +
      '<button type="button" data-view="grid" aria-pressed="' + (state.view === "grid") + '">Grid</button>' +
      '<button type="button" data-view="index" aria-pressed="' + (state.view === "index") + '">Index</button>' +
      '</div></div></div>' +
      '<p class="note">Test: the Call of Duty thumbnail path is deliberately broken to check the fallback block. Showing ' +
      list.length + ' of ' + PROJECTS.length + '.</p>' +
      body;
  }

  function homeView() {
    var featured = ["afk-forever", "heoro", "photo-project-1"].map(function (s) { return PROJECTS[bySlug(s)]; });
    var preview = ["cupid", "neopets-faeries-fragments", "shegan", "kien-tre", "pmsg", "wedding-days"].map(function (s) { return PROJECTS[bySlug(s)]; });
    return '<section class="hero">' +
      '<p class="caption">Hieu Ninh · Creative work</p>' +
      '<h1>Hieu Ninh</h1>' +
      '<p class="lead">placeholder – to be supplied by owner: short personal statement.</p>' +
      '</section>' +
      '<h2 class="section-row"><span>Featured works</span></h2>' +
      '<div class="featured">' + featured.map(card).join("") + '</div>' +
      '<h2 class="section-row"><span>From the archive</span><a href="#/archive">View full archive</a></h2>' +
      '<div class="grid">' + preview.map(card).join("") + '</div>' +
      '<h2>Capabilities</h2>' +
      '<p class="placeholder">placeholder – to be supplied by owner: list of capabilities.</p>' +
      '<h2>About</h2>' +
      '<p class="placeholder">placeholder – to be supplied by owner: biography.</p>' +
      '<h2>Contact</h2>' +
      '<p class="placeholder">placeholder – to be supplied by owner: email and links.</p>';
  }

  function mediaSummary(p) {
    return p.mediaNote || "thumbnail only (media not checked in this mockup)";
  }

  function infoBlock(p) {
    var rows = [
      ["Catalogue type", p.type],
      ["Category (proposed)", catsText(p)],
      ["Media", mediaSummary(p)],
      ["Role, client, year", "placeholder – to be supplied by owner"]
    ];
    if (p.confirm) rows.push(["Status", p.confirm]);
    return '<dl class="info-block">' + rows.map(function (r) {
      var isPh = r[1].indexOf("placeholder") === 0;
      return '<dt>' + esc(r[0]) + '</dt><dd>' + (isPh ? '<span class="placeholder">' + esc(r[1]) + '</span>' : esc(r[1])) + '</dd>';
    }).join("") + '</dl>';
  }

  function pnBlock(slug) {
    // Prev/next walks the catalogue order of projects that have a detail page.
    var pool = PROJECTS.filter(function (p) { return p.detail; });
    var i = -1;
    for (var k = 0; k < pool.length; k++) if (pool[k].slug === slug) i = k;
    var prev = i > 0 ? pool[i - 1] : null;
    var next = i < pool.length - 1 ? pool[i + 1] : null;
    return '<nav class="pn" aria-label="Project navigation">' +
      (prev ? '<a href="#/work/' + prev.slug + '">← Previous: ' + esc(prev.name) + '</a>' : '<span class="disabled">No previous project</span>') +
      (next ? '<a href="#/work/' + next.slug + '">Next: ' + esc(next.name) + ' →</a>' : '<span class="disabled">No next project</span>') +
      '</nav>';
  }

  function header(p) {
    return '<header class="detail-head">' +
      '<div class="crumbs"><a href="#/archive">← Back to archive</a><span class="caption">' + esc(catsText(p)) + '</span></div>' +
      '<h1>' + esc(p.name) + '</h1>' +
      '<p class="lead">' + esc(p.desc) + '</p>' +
      '</header>';
  }

  function imgButton(p, f, i, cls, label) {
    return '<button type="button" class="' + cls + '" data-lb="' + i + '" data-set="' + p.slug + '" aria-label="Open ' + label + ' ' + (i + 1) + '">' +
      '<img src="' + esc(src(f)) + '" alt="' + esc(p.name + ' ' + label + ' ' + (i + 1)) + '" loading="lazy"></button>';
  }

  function detailPage(p) {
    var media = "";
    if (p.detail === "A") {
      media += '<div class="media-block"><video controls preload="none" poster="' + esc(src(p.poster)) + '" src="' + esc(src(p.video)) + '" aria-label="' + esc(p.name) + ' video">Video unavailable in this browser.</video>' +
        '<p class="caption">Video starts on click. Not autoplay. Captions: placeholder – to be supplied by owner.</p></div>';
      media += '<div class="frames">' + p.frames.map(function (f, i) { return imgButton(p, f, i, "frame", "frame"); }).join("") + '</div>';
    } else if (p.detail === "B") {
      media += '<div class="media-block"><img src="' + esc(src(p.poster || p.frames[0])) + '" alt="' + esc(p.name) + ' hero image"></div>';
      if (p.video) {
        media += '<div class="media-block"><video controls preload="none" poster="' + esc(src(p.poster)) + '" src="' + esc(src(p.video)) + '" aria-label="' + esc(p.name) + ' video"></video>' +
          '<p class="caption">Video starts on click. Not autoplay.</p></div>';
      }
      media += '<div class="gallery">' + p.frames.map(function (f, i) {
        return imgButton(p, f, i, (i % 3 === 0 ? "g-feature" : "g-standard"), "image");
      }).join("") + '</div>';
    } else if (p.detail === "C") {
      media += '<div class="photo-open">' + p.frames.slice(0, 3).map(function (f, i) { return imgButton(p, f, i, "", "photo"); }).join("") + '</div>';
      media += '<div class="gallery">' + p.frames.slice(3).map(function (f, i) {
        return imgButton(p, f, i + 3, "g-photo", "photo");
      }).join("") + '</div>';
    }
    return header(p) + '<div class="detail-body">' + media + infoBlock(p) + '</div>' + pnBlock(p.slug);
  }

  function fallbackDetail(p) {
    return header(p) + '<div class="detail-body">' +
      '<p>This project is in the archive with catalogue information only. No detail pattern is built for it in this mockup.</p>' +
      '<div class="media-block"><img src="' + esc(src(p.thumb)) + '" alt="' + esc(p.name + ' thumbnail') + '"></div>' +
      infoBlock(p) + '</div>' + pnBlock(p.slug);
  }

  // ---- state and routing ----
  var state = { cat: "all", order: "catalogue", view: "grid" };
  var lbSet = [], lbIndex = 0, lastFocus = null;

  function render() {
    var hash = location.hash || "#/";
    var m = hash.match(/^#\/work\/([^/]+)$/);
    var html, title;
    if (m) {
      var i = bySlug(m[1]);
      if (i === -1) { html = '<h1>Not found</h1><p><a href="#/archive">Back to archive</a></p>'; title = "Not found"; }
      else {
        var p = PROJECTS[i];
        html = p.detail ? detailPage(p) : fallbackDetail(p);
        title = p.name;
      }
    } else if (hash === "#/archive") { html = archiveView(state); title = "Archive"; }
    else { html = homeView(); title = "Home"; }
    app.innerHTML = html;
    document.title = title + " · Hieu Ninh (Direction 04 mockup)";
    window.scrollTo(0, 0);
    if (hash === "#/archive") bindArchive();
    app.querySelectorAll("[data-lb]").forEach(function (el) {
      el.addEventListener("click", function () {
        openLb(el.getAttribute("data-set"), Number(el.getAttribute("data-lb")), el);
      });
    });
  }

  function bindArchive() {
    app.querySelectorAll("[data-cat]").forEach(function (b) {
      b.addEventListener("click", function () { state.cat = b.getAttribute("data-cat"); render(); focusSel("[data-cat='" + state.cat + "']"); });
    });
    app.querySelectorAll("[data-view]").forEach(function (b) {
      b.addEventListener("click", function () { state.view = b.getAttribute("data-view"); render(); focusSel("[data-view='" + state.view + "']"); });
    });
    var sel = document.getElementById("order");
    if (sel) sel.addEventListener("change", function () { state.order = sel.value; render(); focusSel("#order"); });
  }
  function focusSel(s) { var el = app.querySelector(s); if (el) el.focus(); }

  // ---- lightbox (image is created on open, so the closed dialog has no empty img) ----
  var lb = document.getElementById("lightbox");
  var lbFig = lb.querySelector("figure");
  var lbCap = document.getElementById("lb-cap");
  var lbImg = null;

  function openLb(slug, idx, trigger) {
    var p = PROJECTS[bySlug(slug)];
    lbSet = p.frames.slice();
    lbIndex = idx;
    lastFocus = trigger;
    lbImg = document.createElement("img");
    lbImg.id = "lb-img";
    lbFig.insertBefore(lbImg, lbCap);
    lb.hidden = false;
    showLb();
    lb.querySelector(".lb-close").focus();
  }
  function showLb() {
    lbImg.src = src(lbSet[lbIndex]);
    lbImg.alt = "Image " + (lbIndex + 1) + " of " + lbSet.length;
    lbCap.textContent = (lbIndex + 1) + " / " + lbSet.length;
  }
  function closeLb() {
    lb.hidden = true;
    if (lbImg) { lbImg.remove(); lbImg = null; }
    if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus();
  }
  function stepLb(d) { lbIndex = (lbIndex + d + lbSet.length) % lbSet.length; showLb(); }

  lb.querySelector(".lb-close").addEventListener("click", closeLb);
  lb.querySelector(".lb-prev").addEventListener("click", function () { stepLb(-1); });
  lb.querySelector(".lb-next").addEventListener("click", function () { stepLb(1); });

  document.addEventListener("keydown", function (e) {
    if (!lb.hidden) {
      if (e.key === "Escape") { closeLb(); return; }
      if (e.key === "ArrowRight") { stepLb(1); return; }
      if (e.key === "ArrowLeft") { stepLb(-1); return; }
      if (e.key === "Tab") {
        // Keep focus inside the dialog while it is open.
        var f = Array.prototype.slice.call(lb.querySelectorAll("button"));
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    // Escape on a detail page returns to the archive (visual-system.md, accessibility).
    if (e.key === "Escape" && (location.hash || "").indexOf("#/work/") === 0) location.hash = "#/archive";
  });

  window.addEventListener("hashchange", render);
  render();
})();
