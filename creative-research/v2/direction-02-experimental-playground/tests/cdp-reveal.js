const {T,EV,launch,fs}=require('./tl');
const S=`(()=>{const s=document.getElementById('stage');const p=s.querySelector('.pn');return JSON.stringify({st:s.dataset.stage,open:window.__reveal.openId,pn:p.classList.contains('is-open'),pt:p.querySelector('.pn__t').textContent,y:Math.round(scrollY),lbl:s.querySelector('.rv__slabel').textContent})})()`;
const toStage=`window.scrollTo(0,document.getElementById('stage').getBoundingClientRect().top+scrollY)`;
(async()=>{
const b=await launch(9342);
for(const [w,h,mob] of [[1440,900,false],[768,1024,false],[390,844,true]]){
 await b.viewport(w,h,mob,mob?2:1);await b.goto('');await b.ev(`localStorage.removeItem('d02-rm')`);await b.goto('');await b.sleep(1200);
 await b.ev(toStage);const y0=await b.ev('scrollY');
 const seen=[];
 await b.sleep(250);seen.push(JSON.parse(await b.ev(S)));await b.shot(`${EV}reveal-${w}-s1.png`);
 await b.sleep(650);seen.push(JSON.parse(await b.ev(S)));await b.shot(`${EV}reveal-${w}-s2.png`);
 await b.sleep(1100);seen.push(JSON.parse(await b.ev(S)));await b.shot(`${EV}reveal-${w}-s3.png`);
 await b.sleep(1400);seen.push(JSON.parse(await b.ev(S)));await b.shot(`${EV}reveal-${w}-s4-orbit.png`);
 await b.sleep(3300);seen.push(JSON.parse(await b.ev(S)));await b.shot(`${EV}reveal-${w}-s5-settled-panel.png`);
 T(`reveal ${w}: stages advance 1,2,3,4,5 in time`,(()=>{const a=seen.map(x=>+x.st);return a.every((v,i)=>i===0||v>=a[i-1])&&a[0]<=2&&a[4]===5&&new Set(a).size>=4})(),seen.map(x=>x.st+':'+x.lbl).join(' | '));
 T(`reveal ${w}: no scroll hijack (scrollY unchanged during sequence)`,seen.every(x=>x.y===y0),seen.map(x=>x.y));
 T(`reveal ${w}: design panel auto-opens at stage 4+`,seen[4].pn&&seen[4].open==='design'&&seen[4].pt==='Design',seen[4]);
 const useChip=await b.ev(`getComputedStyle(document.querySelector('.chips')).display!=='none'`);const sel=useChip?'.chip':'.mk';
 await b.clickSel(`${sel}[data-id=video]`);await b.sleep(500);let s=JSON.parse(await b.ev(S));
 T(`reveal ${w}: click Video ${useChip?'chip':'marker'} switches panel`,s.open==='video'&&s.pt==='Video Editing'&&s.pn,s);
 await b.shot(`${EV}reveal-${w}-panel-video.png`);
 await b.clickSel(`${sel}[data-id=ai]`);await b.sleep(400);s=JSON.parse(await b.ev(S));
 T(`reveal ${w}: AI panel content`,s.open==='ai'&&s.pt==='AI',s);
 await b.clickSel(`${sel}[data-id=photo]`);await b.sleep(400);s=JSON.parse(await b.ev(S));
 T(`reveal ${w}: Photo panel content`,s.open==='photo'&&s.pt==='Photography',s);
 // Esc closes and returns focus
 await b.ev(`document.querySelector('${sel}[data-id=photo]').focus()`);await b.key('Escape','Escape',27);await b.sleep(400);s=JSON.parse(await b.ev(S));
 T(`reveal ${w}: Esc closes panel, focus returns to its trigger`,!s.pn&&await b.ev(`document.activeElement.dataset.id==='photo'`),s);
 // reopen then click-away
 await b.clickSel(`${sel}[data-id=design]`);await b.sleep(300);
 await b.click(useChip?200:700,useChip?200:60);await b.sleep(300);s=JSON.parse(await b.ev(S));
 T(`reveal ${w}: click/tap away closes panel`,!s.pn,s);
 // keyboard: Tab to a marker, Enter opens
 await b.ev(`document.querySelector('${sel}[data-id=ai]').focus()`);await b.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,text:String.fromCharCode(13)});await b.send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});await b.sleep(300);s=JSON.parse(await b.ev(S));
 T(`reveal ${w}: keyboard Enter on ${useChip?'chip':'marker'} opens panel`,s.open==='ai'&&s.pn,s);
 // dots + replay
 await b.clickSel('.sd[data-s="2"]');await b.sleep(300);s=JSON.parse(await b.ev(S));
 T(`reveal ${w}: stage dot 2 jumps to state 2 and hides panel`,s.st==='2'&&!s.pn,s);
 await b.shot(`${EV}reveal-${w}-dot2.png`);
 await b.clickSel('.rv__replay');await b.sleep(800);s=JSON.parse(await b.ev(S));
 T(`reveal ${w}: Replay restarts sequence`,['1','2'].includes(s.st),s);
 await b.sleep(7000);s=JSON.parse(await b.ev(S));T(`reveal ${w}: replay settles at 5 again`,s.st==='5',s);
 const ov=await b.ev('document.documentElement.scrollWidth-document.documentElement.clientWidth');
 T(`reveal ${w}: no horizontal overflow`,ov<=0,ov);
 T(`reveal ${w}: console clean`,b.logs.length===0,b.logs);
}
// pointer fallback: panel CTA is a real link
await b.viewport(1440,900,false,1);await b.goto('');await b.ev(`localStorage.removeItem('d02-rm')`);await b.goto('');await b.sleep(1000);await b.ev(toStage);await b.sleep(9000);
T('reveal: panel CTA is a link to the built project',await b.ev(`document.querySelector('.pn__a').getAttribute('href')`)==='#/work/afk-forever',await b.ev(`document.querySelector('.pn__a').getAttribute('href')`));
// reduced motion
await b.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
await b.goto('');await b.sleep(900);await b.ev(toStage);await b.sleep(500);
let s=JSON.parse(await b.ev(S));T('reveal RM: lands directly on settled stage 5, no sequence',s.st==='5'&&s.y>0,s);
await b.shot(`${EV}reveal-1440-reduced-motion.png`);
T('reveal RM: orbit has no running animation/transition',await b.ev(`getComputedStyle(document.querySelector('.mk')).transitionDuration.split(',').every(x=>parseFloat(x)===0)||document.documentElement.classList.contains('rm')`));
await b.send('Emulation.setEmulatedMedia',{features:[]});
// on-page toggle
await b.goto('');await b.sleep(800);await b.ev(`localStorage.removeItem('d02-rm')`);await b.goto('');await b.sleep(800);
await b.clickSel('[data-rm-toggle]');await b.sleep(300);
T('reveal: on-page Reduce motion toggle sets rm class + aria-pressed',await b.ev(`document.documentElement.classList.contains('rm')&&document.querySelector('[data-rm-toggle]').getAttribute('aria-pressed')==='true'`));
await b.clickSel('[data-rm-toggle]');
T('reveal: toggle off again',await b.ev(`!document.documentElement.classList.contains('rm')`));
await b.ev(`localStorage.removeItem('d02-rm')`);
b.close();
fs.writeFileSync(require('os').tmpdir()+'/d02-res_rev.json',JSON.stringify(require('./tl').results,null,1));
})();
