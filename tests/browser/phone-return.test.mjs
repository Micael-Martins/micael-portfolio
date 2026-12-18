import assert from 'node:assert/strict';
import {test} from 'node:test';
import {chromium,webkit} from 'playwright';

const engine=process.env.BROWSER==='webkit'?webkit:chromium;
const base=process.env.PREVIEW_ORIGIN||'http://127.0.0.1:3043';

for(const app of ['yadda','flipp','moody','orbeat']){
 test(app+': background scroll and OLED projection stay fixed throughout closing',async t=>{
  const browser=await engine.launch();
  t.after(()=>browser.close());
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
  page.setDefaultTimeout(25000);
  await page.goto(base+'/previa?iphone=1#projetos');
  await page.locator('.phone-work').waitFor();
  if(!await page.evaluate(()=>!!document.createElement('canvas').getContext('webgl2'))){
    t.skip('WebGL unavailable');return;
  }
  async function settle(){
   await page.locator('#projetos').evaluate(el=>window.scrollTo({
    top:el.getBoundingClientRect().bottom+scrollY-innerHeight,behavior:'instant',
   }));
   await page.waitForFunction(()=>Number(document.querySelector('.phone-light').style.getPropertyValue('--turn'))>.999);
  }
  await settle();
  await page.locator('.phone-projected').waitFor();
  await settle();
  await page.locator('[data-phone-app='+app+']').click();
  await page.locator('.'+app+'-case').waitFor();
  // Exercise closing from deep inside a case, with a sticky return control.
  await page.locator('.'+app+'-case').evaluate(el=>{el.scrollTop=el.scrollHeight;});
  await page.evaluate(()=>{
   window.returnSamples=[];
   function sample(){
    const dialog=document.querySelector('.phone-dialog');
    if(!dialog.open)return;
    const home=document.querySelector('.phone-projected');
    window.returnSamples.push({
     y:scrollY,turn:document.querySelector('.phone-light').style.getPropertyValue('--turn'),
     matrix:home.style.getPropertyValue('--projection'),
    });
    requestAnimationFrame(sample);
   }
   sample();
  });
  if(app==='flipp')await page.keyboard.press('Escape');
  else if(app==='moody')await page.goBack();
  else await page.locator('.'+app+'-controls button').first().click();
  await page.locator('.phone-dialog[open]').waitFor({state:'hidden'});
  const samples=await page.evaluate(()=>window.returnSamples);
  assert.ok(samples.length>8);
  assert.ok(samples.every(frame=>Math.abs(frame.y-samples[0].y)<2),JSON.stringify(samples));
  assert.equal(new Set(samples.map(frame=>frame.turn)).size,1);
  assert.equal(new Set(samples.map(frame=>frame.matrix)).size,1);
  await page.waitForFunction(app=>document.activeElement?.dataset.phoneApp===app,app);
  assert.equal(await page.evaluate(()=>history.scrollRestoration),'auto');
 });
}
