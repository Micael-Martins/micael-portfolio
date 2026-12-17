import assert from 'node:assert/strict';
import {test} from 'node:test';
import {chromium,webkit} from 'playwright';
const engine=process.env.BROWSER==='webkit'?webkit:chromium;
const base=process.env.PREVIEW_ORIGIN||'http://127.0.0.1:3009';

test('the 3D scene becomes ready after mounting and turns after the fade',async()=>{
 const browser=await engine.launch();
 try {
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
  await page.goto(base+'/previa?iphone=1&fundo=tinta#sobre');
  await page.locator('.phone-work').waitFor();
  const move=async position=>{
   await page.locator('.phone-work').evaluate((el,position)=>window.scrollTo({top:scrollY+el.getBoundingClientRect().top-innerHeight*position,behavior:'instant'}),position);
   await page.mouse.wheel(0,1);
  };
  await move(.6);
  // Readiness must come from a rendered frame, not merely a scroll CSS variable.
  await page.locator('.phone-projected').waitFor({state:'attached',timeout:12000});
  await page.waitForFunction(()=>{const o=Number(getComputedStyle(document.querySelector('.phone-studio')).opacity);return o>.2&&o<.8;});
  await move(.3);
  await page.waitForFunction(()=>Number(getComputedStyle(document.querySelector('.phone-studio')).opacity)>.99);
  const first=await page.locator('.phone-projected').evaluate(el=>el.style.getPropertyValue('--projection'));
  assert.match(first,/matrix3d/);
  await move(-.175);
  await page.waitForFunction(()=>document.querySelector('.phone-projected')?.style.getPropertyValue('--screen-visibility')==='hidden');
  const back=await page.locator('.phone-projected').evaluate(el=>el.style.getPropertyValue('--projection'));
  assert.notEqual(first,back);
  await move(-.65);
  await page.waitForFunction(()=>document.querySelector('.phone-projected')?.style.getPropertyValue('--screen-visibility')==='visible');
  const last=await page.locator('.phone-projected').evaluate(el=>el.style.getPropertyValue('--projection'));
  assert.notEqual(back,last);
  assert.equal(await page.locator('.phone-fallback').count(),0);
 }finally{await browser.close();}
});
