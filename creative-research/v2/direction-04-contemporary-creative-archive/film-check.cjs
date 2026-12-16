const {chromium}=require('playwright'), assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch()
 try{
 for(const mode of ['idle','input','hint','return']){
  const p=await browser.newPage()
  p.setDefaultTimeout(5000)
  await p.goto(url)
  await p.waitForFunction(()=>introVideo.duration>0&&!introVideo.paused)
  if(mode==='return'){
   await p.click('#introSkip')
   await p.waitForFunction(()=>introVideo.paused)
   await p.evaluate(()=>scrollTo(0,0))
   await p.waitForFunction(()=>!introVideo.paused)
  }else{
   if(mode==='idle')await p.waitForTimeout(2100)
   if(mode==='input')await p.keyboard.press('Shift')
   await p.evaluate(seconds=>introVideo.currentTime=introVideo.duration-seconds,mode==='hint'?2.5:.4)
   if(mode==='hint')await p.click('#introHint')
   else await p.waitForFunction(()=>introVideo.ended)
   await p.waitForTimeout(1000)
   assert.equal(await p.evaluate(()=>scrollY>=innerHeight-1),mode!=='input')
  }
  console.log(mode,'passed')
  await p.close()
 }
 }finally{await browser.close()}
})()
