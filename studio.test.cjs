const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const source = process.env.STUDIO_URL || pathToFileURL(join(__dirname, 'index.html')).href;
const screenshots = process.env.SCREENSHOT_DIR;
async function main() {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || '/usr/bin/google-chrome',args:['--no-sandbox']});
  const requests=[];
  const page=await browser.newPage({acceptDownloads:true,viewport:{width:1320,height:920},reducedMotion:'reduce'});
  page.on('pageerror', e=>requests.push(e.message));
  await page.route('**/*', route=>{let url=new URL(route.request().url()),base=new URL(source);if (url.protocol==='file:' || (base.protocol!=='file:'&&url.origin===base.origin))return route.continue();requests.push(url.origin);return route.abort();});
  try {
    await page.goto(source);
    const control=(id, name)=>page.locator(`#step-${id}`).getByRole('button',{name,exact:true});
    const state=id=>page.locator(`#step-${id} .state`).innerText();
    const run=(id)=>control(id,'Run sample step').click();
    const progress=()=>page.locator('#progress-value').innerText();
    const receipt=async () => {const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#export').click()]);return {name:download.suggestedFilename(),data:JSON.parse(await fs.readFile(await download.path(),'utf8'))};};
    assert.equal(await page.locator('#templates button').count(),4);
    assert.equal(await page.locator('#export').isDisabled(),true);
    assert.equal(await state('handoff'),'Blocked');assert.match(await page.locator('#step-review .wait').innerText(),/snippet.+references/);
    await page.keyboard.press('Tab');await page.keyboard.press('Tab');
    await control('brief','Run sample step').focus();await page.keyboard.press('Enter');
    assert.equal(await state('brief'),'Complete'); assert.equal(await page.evaluate(()=>document.activeElement.id),'step-brief');
    await run('snippet');assert.equal(await state('review'),'Blocked');assert.match(await page.locator('#step-review .wait').innerText(),/references/);
    await run('links');await control('review','Send to sample review').click();
    assert.equal(await state('review'),'In review');assert.equal(await state('handoff'),'Blocked');
    await control('review','Request changes').click();assert.equal(await state('review'),'Changes requested');
    let partial=await receipt();assert.equal(partial.name,'workflow-seo-receipt.json');assert.equal(partial.data.complete,false);assert.equal(partial.data.synthetic,true);
    assert.deepEqual(partial.data.events.map(e=>e.action),['started','started','started','submitted','returned']);
    if(screenshots) await page.screenshot({path:join(screenshots,'workflow-studio-seo-review.png'),fullPage:true});
    await control('review','Rework and resubmit').click();await control('review','Approve sample').click();await run('handoff');
    assert.equal(await progress(),'5 / 5');const final=await receipt();assert.equal(final.data.complete,true);
    assert.deepEqual(final.data.events.map(e=>e.sequence),[1,2,3,4,5,6,7,8]);
    for(const [workflow, steps, gate] of [['telegram',['outline','practice','archive'],'approval'],['data',['sample','schema','counts','record'],'summary'],['design',['fixture','mobile','keyboard'],'review']]){
      await page.locator(`#template-${workflow}`).click();assert.equal(await page.locator('#export').isDisabled(),true);
      for (const s of steps.filter(s=>s!=='archive'&&s!=='record')) await run(s);
      await control(gate,'Send to sample review').click();await control(gate,'Approve sample').click();
      for (const s of steps.filter(s=>s==='archive'||s==='record')) await run(s);
      assert.equal((await receipt()).data.complete,true);
    }
    await page.locator('#template-seo').click();assert.equal(await progress(),'5 / 5');
    await page.locator('#reset').click();assert.equal(await progress(),'0 / 5');assert.equal(await page.locator('#export').isDisabled(),true);
    await page.locator('#template-telegram').click();assert.equal(await progress(),'4 / 4');
    await page.setViewportSize({width:390,height:844});await page.locator('#language').click();
    assert.equal(await page.locator('html').getAttribute('dir'),'rtl');assert.equal(await page.locator('html').getAttribute('lang'),'ar');
    assert.equal(await page.locator('#workflow-title').innerText(),'تهيئة تيليجرام');assert.equal(await progress(),'4 / 4');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390);
    if(screenshots) await page.screenshot({path:join(screenshots,'workflow-studio-telegram-rtl.png'),fullPage:true});
    assert.deepEqual(requests,[]);
    console.log('PASS: four complete runs, an independent parallel prerequisite, rejection/resubmission, blocked downstream steps, real JSON download, keyboard focus, isolated reset, mobile Arabic RTL, and no external requests.');
  } finally {await browser.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
