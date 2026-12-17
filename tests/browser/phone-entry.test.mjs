import assert from 'node:assert/strict';
import {test} from 'node:test';
import {chromium,webkit} from 'playwright';
const engine=process.env.BROWSER==='webkit'?webkit:chromium;
const base=process.env.PREVIEW_ORIGIN||'http://127.0.0.1:3007';

test('phone fades in before the scroll-driven rotation and reverses on scroll up',async()=>{
 const browser=await engine.launch();
 try {
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
  await page.goto(base+'/previa?iphone=1&fundo=tinta#sobre');
  await page.locator('.phone-work').waitFor();
  const sample=async position=>{
   await page.locator('.phone-work').evaluate((el,position)=>window.scrollTo({top:scrollY+el.getBoundingClientRect().top-innerHeight*position,behavior:'instant'}),position);
   await page.waitForFunction(position=>Math.abs(document.querySelector('.phone-work').getBoundingClientRect().top/innerHeight-position)<.02,position);
   // Wait for the scroll event and its rendering frame, not a wall-clock delay.
   await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
   return page.locator('.phone-studio').evaluate(el=>({opacity:Number(getComputedStyle(el).opacity),y:new DOMMatrix(getComputedStyle(el).transform).m42,turn:Number(document.querySelector('.phone-light').style.getPropertyValue('--turn'))}));
  };
  const start=await sample(.95),middle=await sample(.6),arrived=await sample(.3);
  assert.ok(start.opacity<.05,JSON.stringify(start));
  assert.ok(middle.opacity>.2&&middle.opacity<.8,JSON.stringify(middle));
  assert.ok(middle.y>0&&middle.y<64,JSON.stringify(middle));
  assert.ok(arrived.opacity>.99&&Math.abs(arrived.y)<1,JSON.stringify(arrived));
  assert.ok(arrived.turn<.03,'rotation starts after the entrance');
  const turning=await sample(0);
  assert.ok(turning.turn>.25);
  const reversed=await sample(.6);
  assert.ok(Math.abs(reversed.opacity-middle.opacity)<.05);
  await page.emulateMedia({reducedMotion:'reduce'});
  assert.equal(await page.locator('.phone-studio').evaluate(el=>getComputedStyle(el).opacity),'1');
 }finally{await browser.close();}
});

test('mobile keeps its app home visible without the desktop entrance',async()=>{
 const browser=await engine.launch();
 try {
  const page=await browser.newPage({viewport:{width:393,height:852},reducedMotion:'no-preference'});
  await page.goto(base+'/previa?iphone=1&fundo=tinta#projetos');
  await page.locator('.phone-work').waitFor();
  assert.equal(await page.locator('.phone-studio').evaluate(el=>getComputedStyle(el).opacity),'1');
  assert.equal(await page.locator('.phone-canvas').count(),0);
 }finally{await browser.close();}
});
