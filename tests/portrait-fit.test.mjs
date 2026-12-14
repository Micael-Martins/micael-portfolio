import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source=readFileSync(new URL('../src/app/previa/portrait-fit.js',import.meta.url),'utf8');
const {portraitFit,portraitMask}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));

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


test('the brush follows the local photo center, scale, vertical scroll and parallax',()=>{
  const fit=portraitFit(800,600,300,600);
  assert.deepEqual(portraitMask(fit,640,300,1,0,0,0),{
    x:490,y:0,width:300,height:600,
  });
  const mask=portraitMask(fit,640,300,1.1,5,-7,.04);
  assert.equal(mask.x+mask.width/2,640+5*1.1);
  assert.ok(Math.abs(mask.y+mask.height/2-(300+600*.04-7*1.1))<1e-8);
  assert.equal(mask.width/mask.height,.5);

  const tall=portraitFit(300,900,300,600);
  const bottom=portraitMask(tall,150,450,1,0,0,0);
  assert.equal(bottom.y,300);
  assert.equal(bottom.y+bottom.height,900);
});
