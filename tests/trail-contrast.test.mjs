import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/app/previa/trail-contrast.js',import.meta.url),'utf8');
const {trailCoversIcon}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const box={left:.2,top:.2,width:.4,height:.4};
const sampleCells=[[4,4],[3,3],[5,3],[3,5],[5,5]];
function field(count,density=.8){
  const data=new Float32Array(100);
  for(const [x,y] of sampleCells.slice(0,count))data[y*10+x]=density;
  return data;
}

test('white follows painted coverage and returns to orange when the field drains',()=>{
  assert.equal(trailCoversIcon(field(0),10,10,box,false),false);
  assert.equal(trailCoversIcon(field(5),10,10,box,false),true);
  assert.equal(trailCoversIcon(field(5,.46),10,10,box,true),false);
  assert.equal(trailCoversIcon(field(0),10,10,box,true),false);
});

test('a moving edge does not repeatedly toggle the icon',()=>{
  assert.equal(trailCoversIcon(field(2),10,10,box,false),false);
  assert.equal(trailCoversIcon(field(3),10,10,box,false),true);
  assert.equal(trailCoversIcon(field(2),10,10,box,true),true);
  assert.equal(trailCoversIcon(field(1),10,10,box,true),false);
});

test('off-canvas and collapsed icons reset the contrast',()=>{
  assert.equal(trailCoversIcon(field(5),10,10,{...box,left:2},true),false);
  assert.equal(trailCoversIcon(field(5),10,10,{...box,width:0},true),false);
});

test('the phone and project button respond independently to the same trail',()=>{
  const data=new Float32Array(100);
  const phone={left:.1,top:.1,width:.2,height:.2};
  const button={left:.7,top:.7,width:.2,height:.2};
  for(let row=1;row<=3;row++)for(let col=1;col<=3;col++)data[row*10+col]=1;
  assert.equal(trailCoversIcon(data,10,10,phone,false),true);
  assert.equal(trailCoversIcon(data,10,10,button,false),false);
  data.fill(0);
  for(let row=7;row<=9;row++)for(let col=7;col<=9;col++)data[row*10+col]=1;
  assert.equal(trailCoversIcon(data,10,10,phone,true),false);
  assert.equal(trailCoversIcon(data,10,10,button,false),true);
});
