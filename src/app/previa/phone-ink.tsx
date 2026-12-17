import { useEffect, useRef } from 'react';

// The third coordinate is brush pressure. Wide turns leave a pool of
// colour, while the fast upstrokes pull it into a fine thread.
type Knot = [number,number,number];
const gesture:Knot[] = [
  [-140,505,48], [163,637,31], [552,202,9], [366,199,22],
  [180,196,51], [103,537,26], [430,493,10],
  [700,457,4], [782,276,22], [994,366,45],
  [1180,445,65], [1140,670,9], [1312,553,16],
  [1443,464,9], [1328,350,44], [1449,294,34],
];
const mix=(a:number,b:number,c:number,d:number,t:number)=>{
  const u=1-t;
  return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d;
};

function paint(ctx:CanvasRenderingContext2D,time:number,turn:number) {
  const sin=Math.sin;
  const phase=time*.92+turn*2.4;
  ctx.clearRect(0,0,1600,900);
  ctx.save();
  ctx.translate(800,450);
  ctx.rotate((.5-turn)*.13);
  ctx.translate(-800,-450);
  ctx.beginPath();
  ctx.moveTo(-110,255);
  ctx.bezierCurveTo(270,725+sin(phase)*48,1190,770,1710,95+sin(phase*.7)*125);
  ctx.strokeStyle='#292a2a48';
  ctx.lineWidth=1;
  ctx.stroke();

  const knots=gesture.map(([x,y,r],i):Knot=>[
    x+sin(phase+i*.73)*31+sin(time*.42+i)*16,
    y+sin(phase-i*.72)*41+sin(time*.56+i*1.47)*17,
    r*(.88+.21*sin(phase*1.4-i*1.6)),
  ]);
  // Preserve tangent continuity as each bend drifts independently.
  for(let i=3;i<knots.length-1;i+=3) {
    const prev=knots[i-1],next=knots[i+1],joint=knots[i];
    const weight=[1,.83,.88,.76][i/3-1];
    for(const k of [0,1]) {
      const span=(next[k]-prev[k])/(1+weight);
      prev[k]=joint[k]-span;
      next[k]=joint[k]+span*weight;
    }
    joint[2]=(prev[2]*weight+next[2])/(1+weight);
  }
  const pigment=ctx.createLinearGradient(0,0,1600,450);
  pigment.addColorStop(0,'#ff7d41');
  pigment.addColorStop(.35,'#ff6127');
  pigment.addColorStop(.77,'#ff7338');
  pigment.addColorStop(1,'#ff5b21');
  ctx.fillStyle=pigment;
  ctx.beginPath();
  // A closed contour along each side of the curve avoids seams at the
  // crossing and keeps the edge smooth at different device pixel ratios.
  const far:[number,number][]=[];
  for(let i=0;i<knots.length-1;i+=3) {
    const [a,b,c,d]=knots.slice(i,i+4);
    for(let j=0;j<=64;j++) {
      const t=j/64,u=1-t;
      const x=mix(a[0],b[0],c[0],d[0],t);
      const y=mix(a[1],b[1],c[1],d[1],t);
      const r=mix(a[2],b[2],c[2],d[2],t);
      const tangent=(k:number)=>u*u*(b[k]-a[k])+2*u*t*(c[k]-b[k])+t*t*(d[k]-c[k]);
      const dx=tangent(0),dy=tangent(1);
      const scale=r/Math.hypot(dx,dy);
      ctx.lineTo(x+dy*scale,y-dx*scale);
      far.push([x-dy*scale,y+dx*scale]);
    }
  }
  for(let i=far.length-1;i>=0;i--)ctx.lineTo(...far[i]);
  ctx.closePath();
  ctx.fill();

  function drop(x:number,y:number,r:number,angle=0,stretch=1) {
    ctx.beginPath();
    ctx.ellipse(x,y,r*stretch,r/stretch,angle,0,Math.PI*2);
    ctx.fill();
  }
  const [x,y,r]=knots[knots.length-1];
  drop(x,y,r);
  const lift=(1+sin(phase*1.25))/2;
  drop(x+12+lift*62,y-8-lift*65,13-lift*2,-.74,1+.45*sin(lift*Math.PI));
  drop(x+34+lift*54,y-30-lift*83,4+lift*2);
  drop(108+24*sin(phase),287+37*sin(phase*.8),14+4*sin(phase),-.85,1.24);
  drop(73+18*sin(phase),327+44*sin(phase*.8),5);
  ctx.restore();
}

export default function PhoneInk() {
  const canvas=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const surface=canvas.current!;
    const host=surface.parentElement!;
    const ctx=surface.getContext('2d');
    if(!ctx)return;
    const motion=matchMedia('(prefers-reduced-motion:no-preference)');
    let frame=0,elapsed=0,last=0;
    const draw=(now:number)=>{
      frame=0;
      const playing=motion.matches && host.hasAttribute('data-playing');
      if(playing && last)elapsed+=Math.min(60,now-last);
      last=playing?now:0;
      paint(ctx,elapsed/1000,motion.matches?Number(host.style.getPropertyValue('--turn')||1):1);
      if(playing)frame=requestAnimationFrame(draw);
    };
    const refresh=()=>{
      cancelAnimationFrame(frame);
      if(!surface.clientWidth)return;
      const ratio=Math.min(devicePixelRatio,2,2400/surface.clientWidth);
      surface.width=Math.round(surface.clientWidth*ratio);
      surface.height=Math.round(surface.clientHeight*ratio);
      ctx.setTransform(surface.width/1600,0,0,surface.height/900,0,0);
      draw(performance.now());
    };
    const size=new ResizeObserver(refresh);
    size.observe(surface);
    const visibility=new MutationObserver(refresh);
    visibility.observe(host,{attributes:true,attributeFilter:['data-playing']});
    motion.addEventListener('change',refresh);
    return ()=>{
      cancelAnimationFrame(frame);
      visibility.disconnect();
      size.disconnect();
      motion.removeEventListener('change',refresh);
    };
  },[]);
  return <div className="phone-light phone-ink" aria-hidden><canvas ref={canvas}/></div>;
}
