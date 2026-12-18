import assert from 'node:assert/strict';
import {test} from 'node:test';
import {chromium} from 'playwright';
const base=process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:3005';
for(const app of ['moody','flipp','orbeat'])for(const reducedMotion of ['reduce','no-preference']) {
 test(`${app}: technology strip, scroll reveals and case structure (${reducedMotion})`,async()=>{
  const browser=await chromium.launch();
  try {
   const page=await browser.newPage({viewport:{width:393,height:852},reducedMotion});
   await page.goto(base+'/previa?iphone=1#app-'+app);
   const root=page.locator(`.${app}-case`);
   await root.waitFor();
   assert.equal(await root.locator('.case-tech li').allTextContents().then(items=>items.join(',')),({moody:'macOS,SwiftUI,SwiftData',flipp:'iOS,SwiftUI,SwiftData',orbeat:'iOS,Swift,UIKit,SpriteKit'})[app]);
   if(app!=='orbeat')assert.ok(await root.locator('.case-liquid').evaluateAll(els=>els.length>0&&els.every(el=>el.getAttribute('aria-hidden')==='true')));
   const last=root.locator('dd').last();
   if(reducedMotion==='no-preference'){
    await page.waitForFunction(selector=>document.querySelector(selector)?.hasAttribute('data-case-reveal'),`.${app}-case dd:last-child`);
    assert.equal(await last.getAttribute('data-case-visible'),null);
   }
   await last.scrollIntoViewIfNeeded();
   await page.waitForFunction(selector=>Number(getComputedStyle(document.querySelector(selector)).opacity)>.99,`.${app}-case dl>div:last-child dd`);
   if(app==='moody') {
    const footer=await root.locator('.moody-team').evaluate(el=>({height:el.offsetHeight,bg:getComputedStyle(el).backgroundColor}));
    assert.ok(footer.height<400);
    assert.notEqual(footer.bg,'rgb(255, 91, 33)');
   }
   assert.equal(await root.evaluate(el=>el.scrollWidth<=el.clientWidth),true);
   if(reducedMotion==='no-preference') {
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await root.locator('[data-case-reveal]').evaluateAll(els=>els.every(el=>getComputedStyle(el).opacity==='1')),true);
   }
  }finally{await browser.close();}
 });
}
