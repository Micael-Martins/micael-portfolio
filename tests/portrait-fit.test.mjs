import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source=readFileSync(new URL('../src/app/previa/portrait-fit.js',import.meta.url),'utf8');
const {portraitFit}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));

test('colour portrait matches centered bottom containment in wide and tall image boxes',()=>{
  assert.deepEqual(portraitFit(1400,800,941,1672),{
    x:(1400-941*800/1672)/2,y:0,width:941*800/1672,height:800,
  });
  const fit=portraitFit(300,900,941,1672);
  assert.equal(fit.x,0);
  assert.equal(fit.width,300);
  assert.equal(fit.y+fit.height,900);
  assert.ok(Math.abs(fit.width/fit.height-941/1672)<1e-10);
});
