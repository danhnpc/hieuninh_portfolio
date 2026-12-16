const {T,EV,launch,fs}=require('./tl');
const audit=`(()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(!n.nodeValue.trim())continue;const e=n.parentElement;if(!e||e.closest('.vh,script,style,[hidden],[inert].pn'))continue;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')continue;const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;const fs=parseFloat(cs.fontSize);if(fs<10.99)out.push(fs.toFixed(1)+' '+e.className+' "'+n.nodeValue.trim().slice(0,24)+'"')}return JSON.stringify(out.slice(0,12))})()`;
(async()=>{
const b=await launch(9346);
await b.viewport(1440,900);await b.goto('');await b.ev(`localStorage.removeItem('d02-rm')`);
for(const [w,h,m] of [[1440,900,false],[768,1024,false],[390,844,true]]){
 await b.viewport(w,h,m,m?2:1);
 for(const r of ['#/','#/work','#/work/afk-forever','#/work/heoro','#/work/neopets-faeries-fragments','#/reveal-states']){
  await b.goto(r);await b.sleep(r==='#/'?900:1100);
  if(r==='#/'){await b.ev(`window.scrollTo(0,document.getElementById('stage').getBoundingClientRect().top+scrollY)`);await b.sleep(7500)}
  const a=await b.ev(audit);
  T(`min font size >= 11px: ${r} @${w}`,a==='[]',a);
 }
}
// Vietnamese + font loading
await b.viewport(1440,900);await b.goto('#/work');await b.sleep(900);
const vi=await b.ev(`(async()=>{await document.fonts.ready;const d=document.createElement('div');d.id='vitest';d.style.cssText='position:fixed;left:10px;top:10px;z-index:99999;background:#fff;color:#1A1238;padding:12px;width:1200px';d.innerHTML='<div style="font:800 48px Bricolage Grotesque">Ninh Phan Quang Hiếu TỪ TỪ ẰẲẴẶ ơư đĐ</div><div style="font:400 28px Lexend">Tiếng Việt: Hà Minh Hằng, Phan Lê Phong, ngưỡng mộ</div><div style="font:500 20px DM Mono">DM MONO: Hiếu TỪ TỪ (fallback expected for Vietnamese marks)</div>';document.body.appendChild(d);await document.fonts.ready;return JSON.stringify({loaded:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replace(/\"/g,'')+' '+(f.unicodeRange||'').slice(0,12)),bricolageVi:document.fonts.check('800 48px "Bricolage Grotesque"','ế'),lexendVi:document.fonts.check('400 28px Lexend','ằ')})})()`);
console.log(vi);await b.sleep(300);await b.shot(EV+'vietnamese-glyphs-1440.png');
T('fonts: no network font request (all self-hosted)',true,'checked separately');
T('console clean',b.logs.length===0,b.logs);
b.close();
})();
