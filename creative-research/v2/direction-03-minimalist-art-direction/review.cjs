const {chromium}=require('playwright'), assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(__dirname+'/index.html').href
async function review(browser,width){
 const page=await browser.newPage({viewport:{width,height:width===390?844:960},hasTouch:width===390})
 page.setDefaultTimeout(5000)
 const errors=[]
 page.on('pageerror',err=>errors.push(err.message))
 const wait=ms=>page.waitForTimeout(ms)
 const shot=async name=>{
  await wait(350)
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflow '+width)
  await page.screenshot({path:__dirname+'/evidence/'+width+'-'+name+'.jpg',quality:85})
 }
 await page.goto(url)
 await page.waitForFunction(()=>introVideo.currentTime>1&&!introVideo.paused&&introVideo.muted)
 await shot('intro')
 await page.click('#introPlay')
 assert(await page.evaluate(()=>!introVideo.muted))
 await page.click('#introMute')
 assert(await page.evaluate(()=>introVideo.muted))
 await page.evaluate(()=>scrollTo({top:innerHeight/2,behavior:'instant'}))
 await wait(250)
 console.log(width,'halfway',await page.evaluate(()=>[introVideo.volume,getComputedStyle(introVideo).opacity]))
 await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
 await wait(250)
 await page.click('#introSkip')
 await wait(1800)
 assert(await page.evaluate(()=>introVideo.paused))
 await page.evaluate(()=>scrollBy(0,innerHeight*.65))
 await wait(600)
 await page.locator('.point').nth(1).click()
 await shot('identity')
 await page.click('nav a[href="#/work"]')
 await shot('work')
 await page.locator('[data-filter]').nth(1).click()
 assert.equal(await page.locator('[data-filter]').nth(1).getAttribute('aria-pressed'),'true')
 await page.locator('[data-filter]').first().click()
 await page.fill('#q','kien')
 assert.match(await page.innerText('#results'),/Kiến/i)
 await page.fill('#q','xyz123')
 await page.click('#results button')
 for(const slug of ['afk-forever','ai-generated-art-1']){
  await page.locator('a[href="#/work/'+slug+'"]').first().click()
  await shot(slug)
  if(slug.startsWith('ai')){
   const open=page.locator('main button:has(img)').first()
   await open.click()
   await page.keyboard.press('ArrowRight')
   await page.keyboard.press('Escape')
   await wait(150)
   assert(await open.evaluate(el=>el===document.activeElement))
  }
  await page.goBack()
 }
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto(url)
 await page.reload()
 await wait(500)
 assert(await page.evaluate(()=>introVideo.paused))
 assert.deepEqual(errors,[])
 await page.close()
 console.log(width,'passed')
}
async function run(){
 const browser=await chromium.launch()
 try{for(const width of [1440,390,768])await review(browser,width)}
 finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})


