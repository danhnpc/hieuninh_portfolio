"use strict";
const $ = s => document.querySelector(s);
const fmt = new Intl.NumberFormat("en",{minimumIntegerDigits:3});
const labels = ["AR book","Lyric video","Animation","Illustration & animation","AI artwork","AI game visuals","AI game visuals","AI game visuals","Interiors","Wedding","Preschool","Cosmetics","Photography","School photography"];
PROJECTS.forEach((p,i)=>{
  p.id = fmt.format(i+1);
  p.slug = slugify(p.name);
  p.medium = labels[i];
});
const categories = {
  All:()=>true, Motion:p=>p.videos.length, Images:p=>p.images.length,
  Photography:p=>p.medium.toLowerCase().includes("photography"), AI:p=>p.type==="AI"
};
const search=$("#search"), order=$("select"), detail=$("article"), dialog=$("dialog");
let category="All", point=0, results=[], current, frame;
function params(){
  const q=new URLSearchParams();
  if(category!=="All") q.set("type",category);
  if(search.value) q.set("q",search.value);
  if(order.value==="az") q.set("sort","az");
  if(point!==0) q.set("point",point);
  return q.size?"?"+q:"";
}
function url(p){return "#project/"+p.slug+params()}
function img(file,alt=""){
  return '<img width="960" height="540" loading="lazy" alt="'+alt+'" src="'+asset(file)+'">';
}
const disciplines=[
  ["Design","Illustrated pages and augmented reality come together in AFK Forever.",0],
  ["Video Editing","A night ride through the illustrated streets of Từ Từ.",2],
  ["AI","Game visuals for Neopets Faeries Fragments.",5],
  ["Photography","Two portrait studies in natural light.",12]
];
function annotate(){
  $("#tabs").innerHTML=disciplines.map(([label],i)=>'<button aria-expanded="'+(point===i)+'" aria-controls="note">'+label+'</button>').join("");
  const note=disciplines[point];
  $("#note").innerHTML=note?note[1]+' <a href="'+url(PROJECTS[note[2]])+'">View Project ↗</a>':"";
  [...$("#tabs").children].forEach((b,i)=>b.onclick=()=>{
    point=point===i?-1:i;
    history.replaceState(null,"","#main"+params());
    annotate();
    $("#tabs").children[i].focus({preventScroll:true});
  });
}
const covers=[PROJECTS[2].thumb,"AFK/30.png","Photos/1/1.jpg"];
$("#wall").innerHTML=[2,0,12].map((n,i)=>{
  const p=PROJECTS[n];
  return '<a href="#project/'+p.slug+'"><div>'+img(covers[i])+'</div><span><small>'+p.id+'</small>'+p.name+' ↗</span><small>'+p.medium+'</small></a>';
}).join("");
function listing(){
  results=PROJECTS.filter(p=>categories[category](p)&&fold(p.name+" "+p.medium).includes(fold(search.value.trim())));
  if(order.value==="az") results.sort((a,b)=>a.name.localeCompare(b.name,"vi"));
  $("#count").textContent=results.length+" / "+PROJECTS.length;
  $("#list").innerHTML=results.map(p=>'<a href="'+url(p)+'"><small>'+p.id+'</small>'+img(p.thumb)+'<strong>'+p.name+'</strong><span>'+p.medium+'</span><b aria-hidden="true">↗</b></a>').join("");
  $("#empty").hidden=results.length>0;
  for(const b of $("#filters").children)b.setAttribute("aria-pressed",b.textContent===category);
  for(const link of document.querySelectorAll("#wall a"))link.href=link.hash.split("?")[0]+params();
  $('header nav a:nth-child(2)').href="#archive"+params();
}
function update(){
  history.replaceState(null,"","#archive"+params());
  listing();
  if($("#archive").getBoundingClientRect().top>innerHeight*.5) $("#archive").scrollIntoView();
}
for(const key of Object.keys(categories)){
  const b=document.createElement("button");
  b.textContent=key;
  b.onclick=()=>{category=key;update()};
  $("#filters").append(b);
}
search.oninput=order.onchange=update;
$("#empty button").onclick=()=>{category="All";search.value="";update();search.focus()};
function view(p){
  current=p;
  const pool=results.includes(p)?results:PROJECTS;
  const neighbor=d=>pool[(pool.indexOf(p)+d+pool.length)%pool.length];
  const photos=p.medium.toLowerCase().includes("photography");
  const films=p.videos.map((v,i)=>'<video preload="none" controls playsinline poster="'+asset(p.thumb)+'" aria-label="'+p.name+' film '+(i+1)+'" src="'+asset(v)+'"></video>').join("");
  const images=p.images.map((file,i)=>'<button aria-label="Enlarge image '+(i+1)+'">'+img(file,p.name+" · "+(i+1))+'</button>').join("");
  const gallery='<div class="gallery '+(photos?'photos':p.videos.length?'proofs':'art')+'">'+images+'</div>';
  detail.innerHTML='<a href="#archive'+params()+'">← Back to Index</a><h1>'+p.name+'</h1><p>'+p.id+' &nbsp; / &nbsp; '+p.medium+'</p>'+
    (photos||p.name==="Heoro"?gallery+films:films+gallery)+
    (pool.length>1?'<nav><a href="'+url(neighbor(-1))+'">← '+neighbor(-1).name+'</a><a href="'+url(neighbor(1))+'">'+neighbor(1).name+' →</a></nav>':"");
  detail.querySelectorAll(".gallery button").forEach((b,i)=>b.onclick=()=>{show(i);dialog.showModal()});
  detail.querySelectorAll("video").forEach(v=>v.onplay=()=>detail.querySelectorAll("video").forEach(other=>{if(v!==other)other.pause()}));
}
function show(i){
  const n=current.images.length;
  frame=(i+n)%n;
  $("dialog img").src=asset(current.images[frame]);
  $("dialog img").alt=current.name+" · "+(frame+1);
  $("output").textContent=(frame+1)+" / "+n;
  $("#prev").hidden=$("#next").hidden=n===1;
}
$("#prev").onclick=()=>show(frame-1);
$("#next").onclick=()=>show(frame+1);
$("#close").onclick=()=>dialog.close();
dialog.onkeydown=e=>{
  if(e.key==="ArrowLeft")show(frame-1);
  if(e.key==="ArrowRight")show(frame+1);
};
function route(){
  const [path,state]=location.hash.slice(1).split("?");
  const q=new URLSearchParams(state);
  category=Object.hasOwn(categories,q.get("type"))?q.get("type"):"All";
  order.value=q.get("sort")==="az"?"az":"id";
  search.value=q.get("q")||"";
  point=["-1","1","2","3"].includes(q.get("point"))?Number(q.get("point")):0;
  const p=PROJECTS.find(item=>path==="project/"+item.slug);
  const film=!path||path==="intro"||(!p && !$("#intro").hidden);
  const prior=current;
  if(dialog.open)dialog.close();
  detail.replaceChildren();
  detail.hidden=!p;
  $("main").hidden=!!p;
  setIntroActive(film);
  document.title=(p?p.name:"Creative Archive")+" — Hieu Ninh";
  if(p){viewAfterFilter(p);return}
  current=null;
  annotate();listing();
  if(path && path!=="intro")$("#portrait").classList.add("shown");
  const target=document.getElementById(path||"intro")||$("main");
  target.scrollIntoView();
  const back=prior&&path==="archive"&&$('#list a[href^="#project/'+prior.slug+'"]');
  const focus=back||target;
  focus.tabIndex=back?0:-1;
  focus.focus({preventScroll:true});
  if(back)back.scrollIntoView({block:"nearest"});
}
function viewAfterFilter(p){
  listing();
  view(p);
  scrollTo(0,0);
  detail.focus({preventScroll:true});
}
window.addEventListener("hashchange",route);
route();


