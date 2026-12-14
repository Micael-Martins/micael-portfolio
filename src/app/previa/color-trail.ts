import { portraitFit } from './portrait-fit';
import { useEffect, type RefObject } from 'react';

type Point = { x:number; y:number; time:number };
type Sample = Point & { width:number; phase:number; dx:number; dy:number };
const hold = 3000;
const drain = 850;

// Accumulate a smooth density field. Only its contour is visible, so two
// streams join without overlapping translucent circles or feathered edges.
function deposit(field:Float32Array, w:number, h:number, x:number, y:number, r:number){
  if(r<1)return;
  const left=Math.max(0,Math.floor(x-r));
  const right=Math.min(w-1,Math.ceil(x+r));
  const bottom=Math.min(h-1,Math.ceil(y+r));
  const inv=1/(r*r);
  for(let row=Math.max(0,Math.floor(y-r));row<=bottom;row++){
    const base=1-(row-y)*(row-y)*inv;
    const offset=row*w;
    for(let col=left;col<=right;col++){
      const f=base-(col-x)*(col-x)*inv;
      if(f>0)field[offset+col]+=f*f*f;
    }
  }
}

function attach(host:HTMLElement) {
  const sky=host.querySelector<HTMLElement>('.sky')!;
  const dot=host.querySelector<HTMLElement>('.pointer-dot')!;
  const photo=sky.querySelector<HTMLImageElement>('.hero-photo img')!;
  const wash=sky.querySelector<HTMLCanvasElement>('.color-wash')!;
  const reveal=sky.querySelector<HTMLCanvasElement>('.color-photo')!;
  const bg=wash.getContext('2d')!;
  const fg=reveal.getContext('2d')!;
  const surface=document.createElement('canvas');
  const ink=surface.getContext('2d')!;
  let field:Float32Array, pixels:ImageData;
  let points:Sample[]=[];
  let last:Point|undefined;
  let frame=0, radius=0, path=0, speed=0;
  let targetX=0,targetY=0,x=0,y=0;

  function resize(){
    const {clientWidth:w,clientHeight:h}=sky;
    const scale=Math.min(.48,540/w);
    surface.width=Math.ceil(w*scale);
    surface.height=Math.ceil(h*scale);
    field=new Float32Array(surface.width*surface.height);
    pixels=ink.createImageData(surface.width,surface.height);
    wash.width=w;
    wash.height=h;
    reveal.width=Math.round(w*Math.min(devicePixelRatio,1.5));
    reveal.height=Math.round(h*Math.min(devicePixelRatio,1.5));
    radius=1.4*Math.min(86,Math.max(49,w*.052));
    points=[];
    last=undefined;
  }

  function flow(now:number){
    const w=surface.width,h=surface.height;
    const width=sky.clientWidth,height=sky.clientHeight;
    field.fill(0);
    for(const p of points){
      const age=Math.max(0,now-p.time);
      const remaining=Math.min(1,(hold+drain-age)/drain);
      const surge=1-Math.exp(-age/460);
      const wave=Math.sin(p.phase-age*.0026);
      const cross=Math.cos(p.phase*.57+age*.0019);
      const drift=radius*surge*(wave*.25+cross*.2);
      const cx=p.x*w + (p.dx*surge*12-p.dy*drift)*w/width;
      const cy=p.y*h + (p.dy*surge*12+p.dx*drift+surge*age*.003)*h/height;
      const r=p.width*(1+surge*(.19*cross-.15*wave))*Math.sqrt(remaining);
      deposit(field,w,h,cx,cy,r*w/width);
    }
    const data=pixels.data;
    for(let i=0;i<field.length;i++){
      const density=field[i];
      const j=i*4;
      // A narrow anti-aliased edge, with solid colour inside the stream.
      data[j+3]=(density-.47)*1150;
      if(density<.47)continue;
      data[j]=255;
      data[j+1]=106+18/(1+density);
      data[j+2]=47+22/(1+density);
    }
    ink.putImageData(pixels,0,0);
  }

  function render(now:number){
    frame=0;
    x+=(targetX-x)*.36;
    y+=(targetY-y)*.36;
    dot.style.transform='translate3d('+x+'px,'+y+'px,0)';
    if(Math.hypot(targetX-x,targetY-y)>.3) requestFrame();
    if(!points.length)return;
    while(points.length && now-points[0].time>=hold+drain)points.shift();
    const bounds=sky.getBoundingClientRect();
    if(bounds.bottom<=0 || bounds.top>=innerHeight){
      points=[];
      last=undefined;
    }
    bg.clearRect(0,0,wash.width,wash.height);
    fg.clearRect(0,0,reveal.width,reveal.height);
    if(!points.length)return;
    if(bounds.bottom>0){
      const portrait=photo.getBoundingClientRect();
      flow(now);
      bg.drawImage(surface,0,0,wash.width,wash.height);
      fg.drawImage(surface,0,0,reveal.width,reveal.height);
      const sx=reveal.width/bounds.width, sy=reveal.height/bounds.height;
      fg.globalCompositeOperation='source-in';
      if(photo.naturalWidth){
        const fit=portraitFit(photo.clientWidth,photo.clientHeight,photo.naturalWidth,photo.naturalHeight);
        const scaleX=portrait.width/photo.clientWidth,scaleY=portrait.height/photo.clientHeight;
        fg.drawImage(photo,(portrait.left-bounds.left+fit.x*scaleX)*sx,
          (portrait.top-bounds.top+fit.y*scaleY)*sy,fit.width*scaleX*sx,fit.height*scaleY*sy);
      }
      else fg.clearRect(0,0,reveal.width,reveal.height);
      fg.globalCompositeOperation='source-over';
    }
    requestFrame();
  }

  function requestFrame(){
    if(!frame)frame=requestAnimationFrame(render);
  }

  function move(e:PointerEvent){
    if(e.pointerType!=='mouse' || host.inert)return;
    if(e.target instanceof Element && e.target.closest('.mi')){hide();return}
    targetX=e.clientX;
    targetY=e.clientY;
    if(!dot.classList.contains('visible')){x=targetX;y=targetY}
    dot.classList.add('visible');
    requestFrame();
    const rect=sky.getBoundingClientRect();
    const px=targetX-rect.left,py=targetY-rect.top;
    if(px<0 || py<0 || px>rect.width || py>rect.height || document.querySelector('dialog[open]')){
      last=undefined;
      return;
    }
    const time=performance.now();
    const start=last && time-last.time<180?last:{x:px,y:py,time};
    const distance=Math.hypot(px-start.x,py-start.y);
    if(start===last && distance<10)return;
    const dx=distance?(px-start.x)/distance:1;
    const dy=distance?(py-start.y)/distance:0;
    const steps=Math.max(1,Math.ceil(distance/16));
    speed=distance ? .7*speed+.3*Math.min(1,distance/Math.max(1,time-start.time)/2):0;
    for(let i=1;i<=steps;i++){
      path+=distance/steps;
      const phase=path/52;
      const width=radius*(1-.29*speed+.11*Math.sin(phase));
      points.push({x:(start.x+dx*distance*i/steps)/rect.width,
        y:(start.y+dy*distance*i/steps)/rect.height,
        time:start.time+(time-start.time)*i/steps,width,phase,dx,dy});
    }
    last={x:px,y:py,time};
  }
  function hide(){dot.classList.remove('visible');last=undefined}
  resize();
  window.addEventListener('pointermove',move,{passive:true});
  document.documentElement.addEventListener('pointerleave',hide);
  window.addEventListener('blur',hide);
  window.addEventListener('resize',resize);
  return ()=>{
    hide();
    cancelAnimationFrame(frame);
    window.removeEventListener('pointermove',move);
    document.documentElement.removeEventListener('pointerleave',hide);
    window.removeEventListener('blur',hide);
    window.removeEventListener('resize',resize);
    wash.width=reveal.width=0;
  };
}

export function useColorTrail(root:RefObject<HTMLElement|null>){
  useEffect(()=>{
    const query=matchMedia('(any-hover:hover) and (any-pointer:fine) and (prefers-reduced-motion:no-preference)');
    let dispose:(()=>void)|undefined;
    function update(){
      dispose?.();
      dispose=query.matches && root.current ? attach(root.current) : undefined;
    }
    update();
    query.addEventListener('change',update);
    return ()=>{query.removeEventListener('change',update);dispose?.()};
  },[root]);
}
