const {T,EV,launch}=require('./tl');
const V=`document.getElementById('introVideo')`;
const st=`JSON.stringify({paused:${V}.paused,muted:${V}.muted,vol:+${V}.volume.toFixed(2),op:+getComputedStyle(${V}).opacity,veil:+getComputedStyle(document.getElementById('introVeil')).opacity,vis:getComputedStyle(document.getElementById('introFix')).visibility,y:Math.round(scrollY),t:+${V}.currentTime.toFixed(1),hint:document.getElementById('introHint').classList.contains('on'),play:document.getElementById('introPlay').hidden})`;
(async()=>{
const b=await launch(9340);await b.viewport(1440,900);
await b.goto('');await b.sleep(1500);
let s=JSON.parse(await b.ev(st));
T('intro: muted autoplay without any click',!s.paused&&s.muted,s);
await b.shot(EV+'intro-1-autoplay-muted-1440.png');
// play with sound
await b.clickSel('#introPlay');await b.sleep(500);
s=JSON.parse(await b.ev(st));T('intro: click play turns sound on (muted false, volume 1), button hidden',!s.muted&&s.vol===1&&s.play&&!s.paused,s);
await b.shot(EV+'intro-2-playing-sound-1440.png');
T('intro: mute label reflects state',await b.ev(`document.getElementById('introMute').textContent`)==='Sound on');
// scroll fade
await b.ev('window.scrollTo(0,450)');await b.sleep(500);s=JSON.parse(await b.ev(st));
T('intro: scroll 50% fades opacity and volume to ~0.5, veil ~0.5',Math.abs(s.op-.5)<.08&&Math.abs(s.vol-.5)<.08&&Math.abs(s.veil-.5)<.08,s);
await b.shot(EV+'intro-3-scroll-fade-1440.png');
await b.ev('window.scrollTo(0,900)');await b.sleep(500);s=JSON.parse(await b.ev(st));
T('intro: fully scrolled past -> video paused, layer hidden, volume 0',s.paused&&s.vis==='hidden'&&s.vol===0,s);
await b.ev('window.scrollTo(0,200)');await b.sleep(700);s=JSON.parse(await b.ev(st));
T('intro: scroll back up resumes playback and shows layer',!s.paused&&s.vis==='visible',s);
// mute toggle
await b.ev('window.scrollTo(0,0)');await b.sleep(300);
await b.clickSel('#introMute');await b.sleep(200);s=JSON.parse(await b.ev(st));
T('intro: mute toggle mutes',s.muted,s);
await b.clickSel('#introMute');await b.sleep(200);s=JSON.parse(await b.ev(st));
T('intro: mute toggle unmutes',!s.muted,s);
// hint
await b.ev(`${V}.currentTime=${V}.duration-2.4`);await b.sleep(900);
s=JSON.parse(await b.ev(st));T('intro: hint appears about 3 s before the end',s.hint,s);
await b.shot(EV+'intro-4-hint-1440.png');
// hint click (user clicked => not idle, auto-scroll suppressed anyway)
await b.clickSel('#introHint');await b.sleep(1500);s=JSON.parse(await b.ev(st));
T('intro: hint click smooth-scrolls one screen down',Math.abs(s.y-900)<6,s);
await b.sleep(3500);s=JSON.parse(await b.ev(st));
T('intro: no forced auto-scroll 5 s after the hint (still on screen 2 after the hint click and wait)',Math.abs(s.y-900)<6,s);

// auto-scroll after first end, idle visitor
await b.goto('');await b.sleep(1800);
await b.ev(`${V}.currentTime=${V}.duration-1.2`);
await b.sleep(3500);s=JSON.parse(await b.ev(st));
T('intro: auto-scroll one screen when first playthrough ends and visitor idle',Math.abs(s.y-900)<6,s);
// once only
await b.sleep(2500);
await b.ev('window.scrollTo(0,0)');await b.sleep(2600);
await b.ev(`${V}.currentTime=${V}.duration-1.0`);await b.sleep(3000);s=JSON.parse(await b.ev(st));
T('intro: auto-scroll happens once per page load (second end after scroll-up does not scroll)',s.y<6,s);
await b.shot(EV+'intro-5-after-autoscroll-test-1440.png');
// suppressed when user scrolled
await b.goto('');await b.sleep(1800);
await b.ev('window.scrollTo(0,120)');await b.sleep(300);
await b.ev(`${V}.currentTime=${V}.duration-1.0`);await b.sleep(3000);s=JSON.parse(await b.ev(st));
T('intro: auto-scroll suppressed if the visitor scrolled in the last ~2 s',Math.abs(s.y-120)<6,s);
// suppressed when past half
await b.goto('');await b.sleep(1800);await b.ev('window.scrollTo(0,600)');await b.sleep(2600);
await b.ev(`${V}.paused&&${V}.play()`);
await b.ev(`${V}.currentTime=${V}.duration-1.0`);await b.sleep(3000);s=JSON.parse(await b.ev(st));
T('intro: no auto-scroll when already past half the intro',Math.abs(s.y-600)<6,s);
// skip
await b.goto('');await b.sleep(1500);
await b.clickSel('#introSkip');await b.sleep(600);
T('intro: Skip intro jumps to the reveal stage and focuses the name',await b.ev(`Math.abs(document.getElementById('stage').getBoundingClientRect().top)<4&&document.activeElement.classList.contains('rv__name')||document.activeElement.id==='reveal-name'`),await b.ev(`scrollY+' '+document.activeElement.className`));
// keyboard reach
await b.goto('');await b.sleep(1200);
const order=[];for(let i=0;i<16;i++){await b.key('Tab','Tab',9);order.push(await b.ev(`document.activeElement.id||document.activeElement.textContent.trim().slice(0,14)`))}
T('intro: skip, mute and play are keyboard reachable',['introPlay','introMute','introSkip'].every(x=>order.includes(x)),order.join(' | '));
T('intro: console clean',b.logs.length===0,b.logs);
// reduced motion
await b.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
await b.goto('');await b.sleep(1500);
s=JSON.parse(await b.ev(st));
T('intro RM: no autoplay, paused still frame, rm class on',s.paused&&await b.ev(`document.documentElement.classList.contains('rm')`)&&s.t>0.3&&s.hint,s);
await b.shot(EV+'intro-6-reduced-motion-1440.png');
await b.ev('window.scrollTo(0,300)');await b.sleep(300);s=JSON.parse(await b.ev(st));
T('intro RM: no scroll-linked fade at 33% (opacity 1)',s.op===1&&s.veil===0,s);
await b.ev('window.scrollTo(0,500)');await b.sleep(300);s=JSON.parse(await b.ev(st));
T('intro RM: simple cut past 50%',s.vis==='hidden',s);
await b.ev('window.scrollTo(0,0)');await b.sleep(300);
await b.clickSel('#introPlay');await b.sleep(500);s=JSON.parse(await b.ev(st));
T('intro RM: play button still plays on click',!s.paused&&!s.muted,s);
await b.ev(`${V}.currentTime=${V}.duration-1.0`);await b.sleep(3000);s=JSON.parse(await b.ev(st));
T('intro RM: no auto-scroll',s.y<6,s);
await b.send('Emulation.setEmulatedMedia',{features:[]});
// mobile
await b.viewport(390,844,true,2);await b.goto('');await b.sleep(1800);
await b.shot(EV+'intro-7-mobile-390.png');
s=JSON.parse(await b.ev(st));T('intro mobile 390: plays muted, object-fit contain',!s.paused&&await b.ev(`getComputedStyle(${V}).objectFit`)==='contain',s);
await b.close();
const fs=require('fs');fs.writeFileSync(require('os').tmpdir()+'/d02-res_intro.json',JSON.stringify(require('./tl').results,null,1));
})();
