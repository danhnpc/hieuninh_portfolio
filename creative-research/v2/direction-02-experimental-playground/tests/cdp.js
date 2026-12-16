const {spawn}=require('child_process');const fs=require('fs');const http=require('http');
const EDGE='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const URL0='file:///'+require('path').resolve(__dirname,'../index.html').split(require('path').sep).join('/');
function get(u){return new Promise((res,rej)=>http.get(u,r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>res(d))}).on('error',rej))}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function launch(port=9333){
  const ud=require('os').tmpdir()+'/d02-prof'+port;
  const p=spawn(EDGE,['--headless=new','--disable-gpu','--no-first-run','--remote-debugging-port='+port,'--user-data-dir='+ud,'--allow-file-access-from-files','--window-size=1440,900','about:blank'],{stdio:'ignore'});
  let tabs;for(let i=0;i<40;i++){try{tabs=JSON.parse(await get(`http://127.0.0.1:${port}/json`));if(tabs.length)break}catch(e){}await sleep(250)}
  const tab=tabs.find(t=>t.type==='page');
  const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pend={};const events=[];const logs=[];
  ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&pend[d.id]){pend[d.id](d);delete pend[d.id]}else if(d.method){events.push(d);
    if(d.method==='Runtime.exceptionThrown')logs.push('EXC '+JSON.stringify(d.params.exceptionDetails.exception&&d.params.exceptionDetails.exception.description||d.params.exceptionDetails.text));
    if(d.method==='Runtime.consoleAPICalled'&&['error','warning','assert'].includes(d.params.type))logs.push('CONSOLE.'+d.params.type+' '+d.params.args.map(a=>a.value||a.description).join(' '));
    if(d.method==='Log.entryAdded'&&['error','warning'].includes(d.params.entry.level))logs.push('LOG.'+d.params.entry.level+' '+d.params.entry.text+' '+(d.params.entry.url||''));}};
  const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
  for(const d of ['Page','Runtime','Log','Network'])await send(d+'.enable');await send('Network.setCacheDisabled',{cacheDisabled:true});
  const api={send,logs,sleep,
    async ev(expr){const r=await send('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise:true,userGesture:true});if(r.result.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails.exception&&r.result.exceptionDetails.exception.description||r.result.exceptionDetails));return r.result.result.value},
    async viewport(w,h,mobile=false,dpr=1){await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:dpr,mobile});await send('Emulation.setTouchEmulationEnabled',{enabled:mobile})},
    async goto(hash='',reload=true){await send('Page.navigate',{url:URL0+hash});await sleep(1200)},
    async shot(file,full=false){let params={format:'png'};if(full){const m=await send('Page.getLayoutMetrics');const c=m.result.cssContentSize||m.result.contentSize;params.captureBeyondViewport=true;params.clip={x:0,y:0,width:c.width,height:Math.min(c.height,12000),scale:1}}const r=await send('Page.captureScreenshot',params);fs.writeFileSync(file,Buffer.from(r.result.data,'base64'))},
    async click(x,y){for(const t of ['mouseMoved','mousePressed','mouseReleased'])await send('Input.dispatchMouseEvent',{type:t,x,y,button:'left',clickCount:1})},
    async key(key,code,vk){await send('Input.dispatchKeyEvent',{type:'keyDown',key,code:code||key,windowsVirtualKeyCode:vk||0,text:key.length===1?key:undefined});await send('Input.dispatchKeyEvent',{type:'keyUp',key,code:code||key,windowsVirtualKeyCode:vk||0})},
    async rect(sel){return api.ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2,w:r.width,h:r.height}})()`)},
    async clickSel(sel){const r=await api.rect(sel);if(!r)throw new Error('no '+sel);await api.click(r.x,r.y)},
    close(){try{ws.close()}catch(e){}p.kill()}};
  return api;
}
module.exports={launch,sleep,URL0};
