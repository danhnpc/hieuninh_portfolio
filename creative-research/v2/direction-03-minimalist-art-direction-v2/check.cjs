const {chromium}=require("playwright"),assert=require("assert");
(async()=>{const b=await chromium.launch();try{
for(const width of [1440,390,768]){
const p=await b.newPage({viewport:{width,height:width===390?844:960},deviceScaleFactor:width===390?1:.5});
p.on("pageerror",console.error);p.setDefaultTimeout(5000);
await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href);
await p.waitForFunction(()=>introVideo.currentTime>1&&!introVideo.paused);
await p.click("#introSkip");await p.waitForTimeout(1400);
assert(await p.evaluate(()=>introVideo.paused&&document.documentElement.scrollWidth<=innerWidth));
await p.screenshot({path:"evidence/"+width+".jpg"});
await p.click("nav a");await p.waitForTimeout(400);
await p.screenshot({path:"evidence/work-"+width+".jpg"});
for(const link of await p.locator(".project").all()){
 await link.click();await p.waitForSelector("dialog[open]");
 if(await p.isVisible("#next")){await p.click("#next");await p.waitForFunction(()=>document.querySelector("#media img")?.naturalWidth>0);await p.click("#prev")}
 await p.keyboard.press("Escape")
}
await p.emulateMedia({reducedMotion:"reduce"});await p.reload();assert(await p.evaluate(()=>introVideo.paused));console.log(width,"ok");await p.close()
}}finally{await b.close()}})()
