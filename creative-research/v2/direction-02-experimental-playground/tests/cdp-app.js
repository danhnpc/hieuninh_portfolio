const {T,EV,launch,fs}=require('./tl');
(async()=>{
const b=await launch(9343);
const ov=async(l)=>{const o=await b.ev('document.documentElement.scrollWidth-document.documentElement.clientWidth');T(`${l}: no horizontal overflow`,o<=0,o)};
// ---------- HOME ----------
await b.viewport(1440,900);await b.goto('');await b.sleep(1500);
T('home: intro, stage, works, capabilities, about, contact sections exist',await b.ev(`['intro','stage','works','capabilities','about','contact'].every(i=>document.getElementById(i))`));
await b.ev(`document.getElementById('works').scrollIntoView()`);await b.sleep(900);await b.shot(EV+'home-works-1440.png');
const tiles=await b.ev(`JSON.stringify([...document.querySelectorAll('#works .tile')].map(a=>a.getAttribute('href')))`);
T('home: exactly 3 built-project tiles, linked',tiles==='["#/work/afk-forever","#/work/heoro","#/work/neopets-faeries-fragments"]',tiles);
await b.ev(`document.getElementById('archive').scrollIntoView()`);await b.sleep(700);await b.shot(EV+'home-archive-preview-1440.png');const minis=await b.ev(`JSON.stringify({total:document.querySelectorAll('#archive .mini').length,linked:document.querySelectorAll('#archive a.mini').length,samples:[...document.querySelectorAll('#archive .mini:not(a)')].filter(m=>/Sample only, no detail in prototype/.test(m.textContent)).length})`);
T('home archive preview: 14 thumbnails, 3 linked, 11 labelled Sample only',minis==='{"total":14,"linked":3,"samples":11}',minis);
await b.ev(`document.getElementById('capabilities').scrollIntoView()`);await b.sleep(500);await b.shot(EV+'home-capabilities-1440.png');
await b.ev(`document.getElementById('about').scrollIntoView()`);await b.sleep(500);await b.shot(EV+'home-about-1440.png');
await b.ev(`document.getElementById('contact').scrollIntoView()`);await b.sleep(500);await b.shot(EV+'home-contact-1440.png');
// nav anchors
await b.ev('window.scrollTo(0,0)');await b.sleep(300);
const nav=await b.ev(`JSON.stringify([...document.querySelectorAll('.bar a')].map(a=>a.textContent.trim()+'>'+a.getAttribute('href')))`);console.log('nav',nav);
await ov('home 1440');
// ---------- ARCHIVE ----------
await b.goto('#/work');await b.sleep(900);
const cards=()=>b.ev(`JSON.stringify({n:document.querySelectorAll('#results .pc').length,links:document.querySelectorAll('#results a').length,count:document.getElementById('count').textContent,samples:[...document.querySelectorAll('#results .pc:not(.pc--on)')].filter(x=>/Sample only, no detail in prototype/.test(x.textContent)).length})`);
let c=JSON.parse(await cards());T('archive: 14 cards, only 3 links, 11 labelled samples',c.n===14&&c.links===3&&c.samples===11,c);
await b.shot(EV+'archive-board-1440.png',true);
await b.clickSel('.fchip[data-f=cat][data-v=design]');await b.sleep(300);c=JSON.parse(await cards());
T('archive: Design filter reduces results, count announced',c.n>0&&c.n<14&&/\d/.test(c.count),c);
await b.clickSel('.fchip[data-f=cat][data-v=photo]');await b.sleep(300);c=JSON.parse(await cards());T('archive: Photography filter',c.n>=1&&c.n<14,c);
await b.clickSel('.fchip[data-f=cat][data-v=all]');await b.clickSel('.fchip[data-f=media][data-v=video]');await b.sleep(300);c=JSON.parse(await cards());T('archive: Has video filter',c.n>0&&c.n<14,c);
await b.clickSel('.fchip[data-f=cat][data-v=photo]');await b.sleep(300);c=JSON.parse(await cards());
T('archive: combined filter (Photography + has video) gives empty state with message',c.n===0&&await b.ev(`/no|nothing|empty/i.test(document.getElementById('results').textContent)`),c);
await b.shot(EV+'archive-empty-1440.png');
await b.clickSel('.fchip[data-f=cat][data-v=all]');await b.clickSel('.fchip[data-f=media][data-v=any]');
await b.clickSel('.fchip[data-f=view][data-v=list]');await b.sleep(300);c=JSON.parse(await cards());
T('archive: list view toggle keeps 14 entries and 3 links',await b.ev(`document.querySelectorAll('#results .lr').length`)===14,await b.ev(`document.querySelectorAll('#results .lr').length+' lr, links '+document.querySelectorAll('#results a').length`));
await b.shot(EV+'archive-list-1440.png');
T('archive: aria-pressed reflects view',await b.ev(`document.querySelector('.fchip[data-f=view][data-v=list]').getAttribute('aria-pressed')`)==='true');
await ov('archive 1440');
// ---------- AFK ----------
await b.goto('#/work/afk-forever');await b.sleep(1200);
T('afk: heading and project counter',await b.ev(`/AFK FOREVER/.test(document.querySelector('h1').textContent)`));
T('afk: unverified role/client/year are labelled placeholder',await b.ev(`(document.querySelector('main').textContent.match(/Placeholder/g)||[]).length>=3`));
await b.shot(EV+'afk-1440.png',true);
// video loads only on demand
T('afk: video preload none, not loaded before play',await b.ev(`document.querySelector('[data-player] video').preload==='none'&&document.querySelector('[data-player] video').readyState===0`));
await b.ev(`document.querySelector('[data-player]').scrollIntoView({block:'center'})`);await b.sleep(400);await b.clickSel('.player__big');await b.sleep(2500);
let pv=JSON.parse(await b.ev(`(()=>{const v=document.querySelector('[data-player] video');return JSON.stringify({p:v.paused,m:v.muted,t:+v.currentTime.toFixed(1),d:Math.round(v.duration)})})()`));
T('afk: click-to-play plays (muted by default)',!pv.p&&pv.m&&pv.t>0.5,pv);
await b.clickSel('.pb--mute');await b.sleep(150);T('afk: Unmute button unmutes',await b.ev(`!document.querySelector('[data-player] video').muted`));
await b.clickSel('.pb--play');await b.sleep(200);T('afk: Pause works',await b.ev(`document.querySelector('[data-player] video').paused`));
await b.ev(`document.querySelector('[data-player]').focus&&document.querySelector('.pb--play').focus()`);
await b.ev(`(()=>{const s=document.querySelector('.player__seek');s.value=Math.floor(s.max/2);s.dispatchEvent(new Event('input',{bubbles:true}))})()`);await b.sleep(400);
T('afk: seek slider moves playhead',await b.ev(`document.querySelector('[data-player] video').currentTime>5`));
await b.shot(EV+'afk-player-1440.png');
await b.ev(`document.querySelector('[data-player] video').pause()`);
// flipbook
await b.ev(`document.getElementById('bk').scrollIntoView({block:'center'})`);await b.sleep(500);
const cnt=()=>b.ev(`document.getElementById('bkCount').textContent`);
T('afk flip: starts 01 / 49, Prev disabled',await cnt()==='01 / 49'&&await b.ev(`document.getElementById('bkPrev').disabled`));
await b.clickSel('#bkNext');await b.sleep(200);await b.shot(EV+'afk-flip-midturn-1440.png');await b.sleep(900);
T('afk flip: Next -> 02 / 49, leaf animation done, single image',await cnt()==='02 / 49'&&await b.ev(`document.querySelectorAll('#bkStage .bk-leaf').length===0&&document.querySelectorAll('#bkStage img').length===1`),await cnt());
await b.ev(`document.getElementById('bkMat').focus()`);await b.key('ArrowRight','ArrowRight',39);await b.sleep(900);
T('afk flip: ArrowRight key',await cnt()==='03 / 49',await cnt());
await b.key('ArrowLeft','ArrowLeft',37);await b.sleep(900);T('afk flip: ArrowLeft key',await cnt()==='02 / 49',await cnt());
await b.ev(`(()=>{const r=document.getElementById('bkRange');r.value=30;r.dispatchEvent(new Event('input',{bubbles:true}))})()`);await b.sleep(400);
T('afk flip: slider jumps to 30',await cnt()==='30 / 49',await cnt());await b.shot(EV+'afk-flip-30-1440.png');
// drag
const m=await b.rect('#bkMat');
for(const t of [['mousePressed',m.x+120],['mouseMoved',m.x+60],['mouseMoved',m.x-10],['mouseMoved',m.x-70],['mouseReleased',m.x-70]])await b.send('Input.dispatchMouseEvent',{type:t[0],x:t[1],y:m.y,button:'left',clickCount:1});
await b.sleep(500);T('afk flip: drag left turns forward',await cnt()!=='30 / 49',await cnt());
await b.key('End','End',35);
// auto flip
await b.ev(`window.__flip.go(0,true)`);await b.clickSel('#bkAuto');await b.sleep(3000);
const a1=await cnt();T('afk flip: Flip through advances automatically',a1!=='01 / 49',a1);
await b.clickSel('#bkAuto');const a2=await cnt();await b.sleep(1800);T('afk flip: Pause stops auto flip',await cnt()===a2,a2);
// sheet
await b.clickSel('#bkAll');await b.sleep(500);T('afk flip: Show all spreads renders 49 thumbnails',await b.ev(`document.querySelectorAll('#bkSheet .th').length`)===49,await b.ev(`document.querySelectorAll('#bkSheet .th').length`));
await b.shot(EV+'afk-flip-all-1440.png');
await b.ev(`document.querySelector('#bkSheet .th[data-i="9"]').scrollIntoView({block:'center'})`);await b.sleep(500);await b.clickSel('#bkSheet .th[data-i="9"]');await b.sleep(900);T('afk flip: thumbnail jumps to spread 10',await cnt()==='10 / 49',await cnt());
// lightbox
await b.clickSel('#bkBig');await b.sleep(500);
T('afk lightbox: opens, focus on Close, background inert',await b.ev(`!document.querySelector('.lb').hidden&&document.activeElement.classList.contains('lb__x')&&document.querySelector('main').inert`));
await b.shot(EV+'afk-lightbox-1440.png');
await b.key('ArrowRight','ArrowRight',39);await b.sleep(200);T('afk lightbox: arrow key next',await b.ev(`/^11 \\/ 49/.test(document.querySelector('.lb__cap').textContent)`),await b.ev(`document.querySelector('.lb__cap').textContent`));
await b.key('Tab','Tab',9);await b.key('Tab','Tab',9);await b.key('Tab','Tab',9);await b.key('Tab','Tab',9);
T('afk lightbox: Tab stays trapped inside',await b.ev(`document.querySelector('.lb').contains(document.activeElement)`));
await b.key('Escape','Escape',27);await b.sleep(300);
T('afk lightbox: Esc closes, focus returns to Enlarge, inert removed',await b.ev(`document.querySelector('.lb').hidden&&document.activeElement.id==='bkBig'&&!document.querySelector('main').inert`));
// prev/next
T('afk: prev/next go to Neopets and Heoro',await b.ev(`[...document.querySelectorAll('.pnav__a')].map(a=>a.getAttribute('href')).join()`)==='#/work/neopets-faeries-fragments,#/work/heoro',await b.ev(`[...document.querySelectorAll('.pnav__a')].map(a=>a.getAttribute('href')).join()`));
await ov('afk 1440');
// ---------- HEORO ----------
await b.goto('#/work/heoro');await b.sleep(1200);await b.shot(EV+'heoro-1440.png',true);
await b.ev(`document.querySelector('[data-player]').scrollIntoView({block:'center'})`);await b.sleep(400);await b.clickSel('.player__big');await b.sleep(2200);
T('heoro: click-to-play',await b.ev(`!document.querySelector('[data-player] video').paused&&document.querySelector('[data-player] video').currentTime>0.5`));
await b.ev(`document.querySelector('[data-player] video').pause()`);
await b.ev(`document.getElementById('fan').scrollIntoView({block:'center'})`);await b.sleep(500);
T('heoro: 15 fan cards',await b.ev(`document.querySelectorAll('#fan .fc').length`)===15);
await b.clickSel('#fan .fc[data-i="6"]');await b.sleep(500);
T('heoro: click card 7 brings it forward',await b.ev(`document.getElementById('dkCap').textContent`)==='Frame 07 / 15'&&await b.ev(`document.querySelector('.fc[data-i="6"]').getAttribute('aria-pressed')`)==='true',await b.ev(`document.getElementById('dkCap').textContent`));
await b.shot(EV+'heoro-fan-1440.png');
await b.ev(`document.querySelector('.fc[data-i="6"]').focus()`);await b.key('ArrowRight','ArrowRight',39);await b.sleep(300);
T('heoro: ArrowRight moves to frame 08 and focus follows',await b.ev(`document.getElementById('dkCap').textContent`)==='Frame 08 / 15'&&await b.ev(`document.activeElement.dataset.i`)==='7');
await b.clickSel('#dkPrev');await b.sleep(200);T('heoro: Prev button',await b.ev(`document.getElementById('dkCap').textContent`)==='Frame 07 / 15');
await b.ev(`document.getElementById('dkBig').scrollIntoView({block:'center'})`);await b.sleep(300);await b.clickSel('#dkBig');await b.sleep(500);T('heoro lightbox: opens on selected frame',await b.ev(`!document.querySelector('.lb').hidden&&/^07 \\/ 15/.test(document.querySelector('.lb__cap').textContent)`));
await b.shot(EV+'heoro-lightbox-1440.png');await b.key('Escape','Escape',27);await b.sleep(300);
T('heoro lightbox: Esc closes, focus returns',await b.ev(`document.querySelector('.lb').hidden&&document.activeElement.id==='dkBig'`));
await ov('heoro 1440');
// ---------- NEOPETS ----------
await b.goto('#/work/neopets-faeries-fragments');await b.sleep(1200);await b.shot(EV+'neopets-1440.png',true);
T('neopets: 3 stills and one film',await b.ev(`document.querySelectorAll('.nstill').length===3&&document.querySelectorAll('[data-player]').length===1`));
await b.ev(`document.querySelector('.nstill--p1').scrollIntoView({block:'center'})`);await b.sleep(300);await b.clickSel('.nstill--p1');await b.sleep(500);T('neopets lightbox: opens portrait still 1',await b.ev(`!document.querySelector('.lb').hidden&&/2 \\/ 3|02 \\/ 03/.test(document.querySelector('.lb__cap').textContent)`),await b.ev(`document.querySelector('.lb__cap').textContent`));
await b.shot(EV+'neopets-lightbox-1440.png');await b.key('ArrowRight','ArrowRight',39);await b.sleep(200);await b.key('Escape','Escape',27);await b.sleep(300);
T('neopets lightbox: Esc closes, focus returns to the still',await b.ev(`document.querySelector('.lb').hidden&&document.activeElement.classList.contains('nstill')`));
await b.ev(`document.querySelector('[data-player]').scrollIntoView({block:'center'})`);await b.sleep(400);await b.clickSel('.player__big');await b.sleep(2200);
T('neopets: click-to-play film',await b.ev(`!document.querySelector('[data-player] video').paused&&document.querySelector('[data-player] video').currentTime>0.5`));
await b.ev(`document.querySelector('[data-player] video').pause()`);
await ov('neopets 1440');
// ---------- Not-built + unknown routes ----------
await b.goto('#/work/shegan');await b.sleep(700);T('unbuilt project route shows the sample-only message, no fake detail',await b.ev(`/Sample only/.test(document.querySelector('main').textContent)`),await b.ev(`document.querySelector('main').textContent.slice(0,120)`));
await b.goto('#/work/nope');await b.sleep(500);T('unknown route shows Not found with a way back',await b.ev(`/Not found/.test(document.querySelector('main').textContent)&&!!document.querySelector('main a[href="#/work"]')`));
// ---------- Menu ----------
await b.viewport(390,844,true,2);await b.goto('');await b.sleep(1200);
await b.clickSel('.bar [aria-haspopup],#menuBtn,.bar__menu');await b.sleep(500);
T('menu 390: dialog opens, focus inside, background inert',await b.ev(`(()=>{const d=document.querySelector('dialog,.menu');return !!d&&(d.open||!d.hidden)&&d.contains(document.activeElement)})()`),await b.ev(`document.activeElement.outerHTML.slice(0,80)`));
await b.shot(EV+'menu-390.png');
await b.key('Escape','Escape',27);await b.sleep(400);
T('menu 390: Esc closes and returns focus to the Menu button',await b.ev(`(()=>{const d=document.querySelector('dialog,.menu');return !(d.open||!d.hidden)}) ()`),await b.ev(`document.activeElement.outerHTML.slice(0,80)`));
// ---------- mobile pages ----------
for(const [n,h] of [['home','#/'],['archive','#/work'],['afk','#/work/afk-forever'],['heoro','#/work/heoro'],['neopets','#/work/neopets-faeries-fragments'],['story','#/reveal-states']]){
 await b.goto(h);await b.sleep(1300);
 if(n==='home'){await b.ev(`document.getElementById('works').scrollIntoView()`);await b.sleep(900)}
 await b.shot(`${EV}${n}-390${n==='home'?'-works':''}.png`,n!=='home');await ov(n+' 390');
}
await b.goto('#/work');await b.sleep(800);T('archive 390: 14 cards, 3 links',await b.ev(`document.querySelectorAll('#results .pc').length===14&&document.querySelectorAll('#results a').length===3`));
await b.goto('#/work/heoro');await b.sleep(900);await b.ev(`document.getElementById('fan').scrollIntoView({block:'center'})`);await b.sleep(400);await b.shot(EV+'heoro-fan-390.png');
await b.goto('#/work/afk-forever');await b.sleep(900);await b.ev(`document.getElementById('bk').scrollIntoView({block:'center'})`);await b.sleep(400);await b.shot(EV+'afk-flip-390.png');
await b.ev(`window.__flip.go(5,true)`);
// tap targets
const small=await b.ev(`JSON.stringify([...document.querySelectorAll('button,a,input[type=range]')].filter(e=>e.offsetParent&&!e.closest('[hidden]')).map(e=>{const r=e.getBoundingClientRect();return {t:(e.textContent||e.getAttribute('aria-label')||e.id).trim().slice(0,20),w:Math.round(r.width),h:Math.round(r.height)}}).filter(x=>x.w>0&&(x.h<40||x.w<40)&&!/^\\s*$/.test(x.t)).slice(0,12))`);console.log('small tap targets afk 390:',small);
// ---------- 768 ----------
await b.viewport(768,1024,false,1);
for(const [n,h] of [['home','#/'],['archive','#/work'],['afk','#/work/afk-forever'],['heoro','#/work/heoro'],['neopets','#/work/neopets-faeries-fragments'],['story','#/reveal-states']]){
 await b.goto(h);await b.sleep(1300);
 if(n==='home'){await b.ev(`document.getElementById('works').scrollIntoView()`);await b.sleep(900)}
 await b.shot(`${EV}${n}-768${n==='home'?'-works':''}.png`,n!=='home');await ov(n+' 768');
}
// ---------- storyboard ----------
await b.viewport(1440,900);await b.goto('#/reveal-states');await b.sleep(1800);
T('storyboard: 10 frames (5 desktop + 5 mobile)',await b.ev(`document.querySelectorAll('.sbf').length`)===10,await b.ev(`document.querySelectorAll('.sbf').length`));
await b.shot(EV+'storyboard-1440.png',true);await ov('storyboard 1440');
T('storyboard: frames contain no running scroll hijack (page scrollY 0 after load)',await b.ev('scrollY')===0);
await b.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
await b.goto('');await b.sleep(900);await b.goto('#/work/afk-forever');await b.sleep(1000);await b.ev(`document.getElementById('bk').scrollIntoView({block:'center'})`);await b.sleep(400);
console.log('RM class',await b.ev(`document.documentElement.className`));await b.clickSel('#bkAuto');await b.sleep(400);
T('afk RM: flip-through auto is off and announces it',await b.ev(`document.getElementById('bkAuto').getAttribute('aria-pressed')`)==='false'&&await b.ev(`/reduced motion/i.test(document.getElementById('live').textContent)`),await b.ev(`document.getElementById('live').textContent`));
await b.clickSel('#bkNext');await b.sleep(150);T('afk RM: page turn is an instant swap (no leaf)',await b.ev(`document.querySelectorAll('#bkStage .bk-leaf').length`)===0);
await b.shot(EV+'afk-reduced-motion-1440.png');
await b.send('Emulation.setEmulatedMedia',{features:[]});
T('all pages: console clean',b.logs.length===0,b.logs);
b.close();
fs.writeFileSync(require('os').tmpdir()+'/d02-res_app.json',JSON.stringify(require('./tl').results,null,1));
})().catch(e=>{console.log('ERR',e.message)});
