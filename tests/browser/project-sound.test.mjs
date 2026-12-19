import assert from 'node:assert/strict';
import {test} from 'node:test';
import {chromium} from 'playwright';
const base=process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:3005';
for(const width of [393,1440])test(`project sound control shares the home state (${width}px)`,async()=>{
 const browser=await chromium.launch();
 try {
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  page.setDefaultTimeout(10000);
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base+'/previa?iphone=1#projetos');
  await page.getByRole('link',{name:'Abrir Orbeat',exact:true}).waitFor();
  for(const app of ['orbeat','moody','flipp','yadda','choice','gamestack','amparo','taskflow']){
   await page.evaluate(id=>{location.hash='app-'+id},app);
   const dialog=page.locator('dialog[open]').first();
   const control=dialog.getByRole('button',{name:'Som do site',exact:true});
   await control.waitFor();
   // Exercise the shared provider inside the native modal's focus boundary.
   if(await control.getAttribute('aria-pressed')==='true')await control.click();
   await page.waitForFunction(()=>document.querySelector('dialog[open] .sound-toggle')?.getAttribute('aria-pressed')==='false');
   assert.equal(await page.locator('.topbar .sound-toggle').getAttribute('aria-pressed'),'false');
   await control.click();
   await page.waitForFunction(()=>document.querySelector('dialog[open] .sound-toggle')?.getAttribute('aria-pressed')==='true');
   assert.equal(await page.locator('.topbar .sound-toggle').getAttribute('aria-pressed'),'true');
   const scroll=dialog.locator('article').first();
   if(await scroll.count())await scroll.evaluate(el=>{el.scrollTop=el.scrollHeight});
   else await dialog.evaluate(el=>{el.scrollTop=el.scrollHeight});
   await control.click();
   await page.waitForFunction(()=>document.querySelector('dialog[open] .sound-toggle')?.getAttribute('aria-pressed')==='false');
   const bounds=await control.boundingBox();assert.ok(bounds&&bounds.x>=0&&bounds.x+bounds.width<=width);
   await page.keyboard.press('Escape');
   await dialog.waitFor({state:'hidden'});
   assert.equal(await page.locator('.topbar .sound-toggle').getAttribute('aria-pressed'),'false');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
});

test('global mute silences music and native video controls, then restores their preferences',async()=>{
 const browser=await chromium.launch();
 try {
  const page=await browser.newPage({reducedMotion:'reduce'});
  await page.goto(base+'/previa?iphone=1#app-orbeat');
  const control=page.locator('.orbeat-case .sound-toggle');await control.waitFor();
  if(await control.getAttribute('aria-pressed')!=='true')await control.click();
  await page.waitForFunction(()=>document.querySelector('.orbeat-case .sound-toggle')?.getAttribute('aria-pressed')==='true');
  const audio=page.locator('.phone-dialog audio');
  const video=page.locator('.orbeat-case video');
  await video.evaluate(el=>{el.muted=false});
  await page.locator('.orbeat-track').click();
  await control.click();
  await page.waitForFunction(()=>[...document.querySelectorAll('audio,video')].every(el=>el.muted));
  // Native controls and starting playback cannot bypass the global mute.
  await video.evaluate(el=>{el.muted=false});
  await page.waitForFunction(()=>document.querySelector('.orbeat-case video').muted);
  await page.locator('.orbeat-track').click();
  assert.equal(await audio.evaluate(el=>el.muted),true);
  await control.click();
  await page.waitForFunction(()=>!document.querySelector('.phone-dialog audio').muted);
  assert.equal(await video.evaluate(el=>el.muted),false);
  const styles=await page.locator('.sound-toggle').evaluateAll(elements=>elements.map(e=>{const s=getComputedStyle(e);return [s.width,s.height,s.borderWidth]}));
  assert.deepEqual(styles[0],styles[1]);
 }finally{await browser.close()}
});

test('global mute cancels YADDA speech and blocks both phrase and board speech until enabled',async()=>{
 const browser=await chromium.launch();
 try {
  const page=await browser.newPage({viewport:{width:393,height:900},reducedMotion:'reduce'});
  await page.addInitScript(()=>{
   window.voiceCalls={speak:0,cancel:0};
   Object.defineProperty(window,'speechSynthesis',{value:{speak(){window.voiceCalls.speak++},cancel(){window.voiceCalls.cancel++}}});
  });
  await page.goto(base+'/previa?iphone=1#app-yadda');
  const control=page.locator('.yadda-case .sound-toggle');await control.waitFor();
  if(await control.getAttribute('aria-pressed')!=='true')await control.click();
  const phrase=page.locator('.yadda-phrase button').first();
  await phrase.click();
  assert.equal(await page.evaluate(()=>window.voiceCalls.speak),1);
  const previous=await page.evaluate(()=>window.voiceCalls.cancel);
  await control.click();
  await page.waitForFunction(count=>window.voiceCalls.cancel>count,previous);
  await phrase.click();
  await page.locator('.yadda-tiles button').first().click();
  await page.getByRole('button',{name:'Falar',exact:true}).click();
  assert.equal(await page.evaluate(()=>window.voiceCalls.speak),1);
  await control.click();
  assert.equal(await page.evaluate(()=>window.voiceCalls.speak),1);
  await page.getByRole('button',{name:'Falar',exact:true}).click();
  assert.equal(await page.evaluate(()=>window.voiceCalls.speak),2);
 }finally{await browser.close()}
});
