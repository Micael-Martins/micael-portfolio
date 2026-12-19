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
   const control=dialog.getByRole('button',{name:'Efeitos sonoros',exact:true});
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
