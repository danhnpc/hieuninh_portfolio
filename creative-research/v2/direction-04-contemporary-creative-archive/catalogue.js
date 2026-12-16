  var ROOT = "../../../Editable%20Portfolio%20Website_files/";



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
      thumb: "Themenail/ai-project-1.png", videos: [], images: seq("AI/1/", 1, 11, "png") },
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

