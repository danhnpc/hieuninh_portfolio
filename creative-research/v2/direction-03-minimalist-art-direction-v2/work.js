const base = "../../../Editable%20Portfolio%20Website_files/";
const projects = [
  {
    title:"Từ Từ", kind:"Short animation", cover:"Themenail/tutu.png",
    note:"A moonlit street, a motorbike and a chance encounter in Từ Từ.",
    alt:"Two characters on a blue street under the moon", media:["Video/tutu.mp4"]
  },
  {
    title:"AFK Forever", kind:"Augmented reality book", cover:"AFK/30.png",
    note:"From pencil sketches to illustrated spreads and augmented reality in AFK Forever.",
    alt:"A small figure surrounded by sweeping violet and turquoise forms",
    media:["Video/ARK.mp4", ...[3,9,17,22,30,39,47].map(i=>"AFK/"+i+".png")]
  },
  {
    title:"Fleurs Sauvages", kind:"Portrait series", cover:"Photos/1/1.jpg",
    note:"Natural light, a white dress and the reflections in a car window in Fleurs Sauvages.",
    alt:"A woman rests her arms on the open window of a vintage car",
    media:[1,9,3,5,6,7,8,2,4].map(i=>"Photos/1/"+i+(i===4?".png":".jpg"))
  }
];
const $ = selector => document.querySelector(selector);
const viewer = $("dialog"), media = $("#media");
let current, index;
function show(position) {
  index = (position + current.media.length) % current.media.length;
  const file = current.media[index];
  const film = file.endsWith(".mp4");
  const item = document.createElement(film ? "video" : "img");
  if (film) {
    item.controls = item.playsInline = true;
    item.poster = base + current.cover;
    item.setAttribute("aria-label",current.title);
  } else item.alt = current.title + ", image " + (index+1);
  item.onerror = () => media.textContent = "Media unavailable. Close this view or try another frame.";
  item.src = base + file;
  media.replaceChildren(item);
  $("output").textContent = (index+1)+" / "+current.media.length;
  $(".controls").hidden = current.media.length === 1;
}
function openProject(project) {
  current = project;
  $("#title").textContent = project.title;
  show(0);
  viewer.showModal();
}
$("#close").onclick = () => viewer.close();
viewer.onclose = () => media.replaceChildren();
$("#prev").onclick = () => show(index-1);
$("#next").onclick = () => show(index+1);
viewer.onkeydown = e => {
  if(e.target.tagName==="VIDEO" || current.media.length===1) return;
  if(e.key==="ArrowLeft") show(index-1);
  if(e.key==="ArrowRight") show(index+1);
};
const tabs = document.querySelectorAll(".disciplines button");
projects.forEach((project,i)=>{
  const link = document.createElement("button");
  link.className = "project";
  link.innerHTML = '<span class="cover"><img loading="lazy" alt="'+project.alt+'" src="'+base+project.cover+'"></span><span class="caption"><strong>'+project.title+'</strong><span>'+project.kind+'</span><b aria-hidden="true">↗</b></span>';
  link.onclick = () => openProject(project);
  $("#projects").append(link);
  tabs[i].onclick = () => {
    tabs.forEach(t=>t.setAttribute("aria-pressed",String(t===tabs[i])));
    const action = document.createElement("button");
    action.textContent = "View "+project.title+" ↗";
    action.onclick = link.onclick;
    $("#note").replaceChildren(project.note,action);
  };
});
tabs[0].click();
window.setIntroActive(true);
