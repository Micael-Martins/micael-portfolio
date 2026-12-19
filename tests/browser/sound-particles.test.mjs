import assert from 'node:assert/strict';
import {test} from 'node:test';
import {chromium} from 'playwright';
const base=process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:3005';
async function mute(control) {
 if(await control.getAttribute('aria-pressed')!=='true') {
  await control.click();
  await control.page().waitForFunction(()=>document.querySelector('dialog[open] .sound-toggle, .topbar .sound-toggle')?.getAttribute('aria-pressed')==='true');
 }
 await control.click();
 assert.equal(await control.getAttribute('aria-pressed'),'false');
}


test('home and YADDA sound actions signal only while muted',async()=>{
 const browser=await chromium.launch();
 try {
  const page=await browser.newPage({viewport:{width:393,height:900},reducedMotion:'no-preference'});
  await page.addInitScript(()=>sessionStorage.setItem('previa-orbe-v1','true'));
  await page.goto(base+'/previa?iphone=1');
  await page.getByRole('link',{name:'Abrir Orbeat',exact:true}).waitFor();
  const home=page.locator('.topbar .sound-toggle');
  await mute(home);
  await page.locator('.toolbox button').first().click();
  await page.locator('.topbar .sound-particles').waitFor();
  assert.equal(await page.locator('.topbar .sound-particles i').count(),6);
  await home.click();
  assert.equal(await home.locator('.sound-particles').count(),0);
  await page.locator('.toolbox button').first().click();
  assert.equal(await home.locator('.sound-particles').count(),0);
  await page.evaluate(()=>{location.hash='app-yadda'});
  const control=page.locator('.yadda-case .sound-toggle');await control.waitFor();
  await mute(control);
  await page.waitForTimeout(900);
  await page.locator('.yadda-phrase button').first().click();
  await control.locator('.sound-particles').waitFor();
  assert.equal(await control.getAttribute('aria-pressed'),'false');
  assert.equal(await page.locator('.topbar .sound-particles').count(),0);
  assert.equal(await control.locator('.sound-particles i').first().evaluate(e=>getComputedStyle(e).animationName),'sound-spark');
  await control.click();
  assert.equal(await control.locator('.sound-particles').count(),0);
  await page.locator('.yadda-phrase button').first().click();
  assert.equal(await control.locator('.sound-particles').count(),0);
 }finally{await browser.close()}
});

test('Orbeat signals every 3s during playback and stops on pause; reduced motion uses a contour',async()=>{
 const browser=await chromium.launch();
 try {
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  await page.goto(base+'/previa?iphone=1#app-orbeat');
  const control=page.locator('.orbeat-case .sound-toggle');await control.waitFor();
  await mute(control);
  await page.evaluate(()=>{window.soundSignals=0;window.addEventListener('portfolio-sound-activity',()=>window.soundSignals++)});
  await page.locator('.orbeat-track').click();
  await control.locator('.sound-particles').waitFor();
  assert.equal(await control.locator('.sound-particles').evaluate(e=>getComputedStyle(e).borderWidth),'1px');
  assert.equal(await control.locator('.sound-particles i').first().evaluate(e=>getComputedStyle(e).animationName),'none');
  const first=await page.evaluate(()=>window.soundSignals);
  await page.waitForTimeout(3100);
  assert.equal(await page.evaluate(()=>window.soundSignals),first+1);
  await page.locator('.orbeat-track').click();
  const paused=await page.evaluate(()=>window.soundSignals);
  await page.waitForTimeout(3100);
  assert.equal(await page.evaluate(()=>window.soundSignals),paused);
  assert.equal(await control.locator('.sound-particles').count(),0);
  await control.click();
  await page.locator('.orbeat-track').click();
  await page.waitForTimeout(3100);
  assert.equal(await control.locator('.sound-particles').count(),0);
 }finally{await browser.close()}
});
