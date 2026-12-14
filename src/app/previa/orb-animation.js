/**
 * Sequência aprovada em exploracoes/previa-orbe-m/index.html.
 * @param {{canvas: HTMLCanvasElement, isReady: ()=>boolean,
 * getDestination: ()=>HTMLElement|null, onTravel:(progress:number)=>void,
 * onComplete:()=>void, onError:(error:unknown)=>void}} options
 * @returns {()=>void}
 */
export function startOrbIntro(options) {

  const canvas = document.createElement('canvas');
  canvas.width=2280; canvas.height=1590;
  const ctx = canvas.getContext('2d');
  const strokes = [];
  // Os percursos usam coordenadas relativas à área de tinta de cada letra.
  const glyphs = {
    M: [['M8 100 V0 L50 96 L92 0 V100',0,1550]],
    i: [['M50 100 V36',0,740],['M50 7 v1',860,140,1.2]],
    c: [['M99 34 C86 -6 10 -4 10 50 S85 107 99 66',0,1160]],
    a: [['M6 31 C12 1 89 -4 89 34 V100',0,1140],
        ['M89 42 C66 50 11 39 11 72 C11 104 77 101 89 64',430,880]],
    e: [['M97 73 C80 109 10 96 10 50 C10 -5 91 -6 91 49 H9',0,1330]],
    l: [['M50 0 V100',0,960]],
    r: [['M17 100 V0',0,870],['M17 40 Q30 4 100 10',385,610]],
    t: [['M35 0 V77 Q35 97 100 91',0,1040],['M0 22 H100',675,440]],
    n: [['M10 100 V0',0,865],['M10 43 C12 1 90 -7 90 40 V100',330,1040]],
    s: [['M97 30 C89 -1 10 0 11 28 C12 55 89 41 89 72 C89 101 12 101 3 70',0,1390]]
  };
  const sheet=document.createElement('canvas');
  sheet.width=canvas.width;
  sheet.height=canvas.height;
  const mask=sheet.getContext('2d');
  const scale=canvas.width/760;
  const font='600 198px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  const rows=[['Micael',[70,450,290,655,460,740]],['Martins',[345,625,880,560,1020,785,1250]]];
  mask.font=font;
  const tracking=-7;
  function width(word) {
    return [...word].reduce((sum,c)=>sum+mask.measureText(c).width+tracking,-tracking);
  }
  const fit= Math.min(680/width('Martins'), 680/width('Micael'));
  const cap=mask.measureText('M').actualBoundingBoxAscent;
  mask.scale(scale*fit,scale*fit);
  function compose(word,times,baseline) {
    let pen=(760/fit-width(word))/2;
    [...word].forEach((letter,index)=>{
      const m=mask.measureText(letter);
      const x=pen-m.actualBoundingBoxLeft, y=baseline-m.actualBoundingBoxAscent;
      const w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight;
      const h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
      mask.fillText(letter,pen,baseline);
      const paths=glyphs[letter].map(([d,delay,duration,weight=1])=>{
        const path=document.createElementNS('http://www.w3.org/2000/svg','path');
        path.setAttribute('d',d);
        const line=new Path2D();
        let length=0, prev;
        const total=path.getTotalLength();
        for(let i=0;i<=400;i++) {
          const p=path.getPointAtLength(total*i/400);
          const px=x+w*p.x/100,py=y+h*p.y/100;
          if(i) {
            line.lineTo(px,py);
            length+=Math.hypot(px-prev.x,py-prev.y);
          } else line.moveTo(px,py);
          prev={x:px,y:py};
        }
        return {line,length,start:times[index]+delay,duration,weight};
      });
      strokes.push({x,y,w,h,paths});
      pen+=m.width+tracking;
    });
  }
  compose(...rows[0],265/fit-21);
  compose(...rows[1],265/fit+cap+21);

  function renderWriting(ms) {

    ctx.setTransform(scale*fit,0,0,scale*fit,0,0);
    ctx.clearRect(0,0,760/fit,530/fit);
    ctx.lineCap='round';
    ctx.lineJoin='round';
    for(const {x,y,w,h,paths} of strokes) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x-1,y-1,w+2,h+2);
      ctx.clip();
      for(const [delay,color] of [[0,'#ff8351'],[92,'#fff5e4']]) {
        ctx.strokeStyle=ctx.fillStyle=color;
        if(paths.every(p=>ms>=p.start+p.duration+delay)) {
          ctx.fillRect(x-1,y-1,w+2,h+2);
          continue;
        }
        for(const {line,length,start,duration,weight} of paths) {
          const t=Math.min(1,(ms-start-delay)/duration);
          if(t<=0) continue;
          const progress=t-.72*Math.sin(2*Math.PI*t)/(2*Math.PI);
          ctx.setLineDash([progress*length,length+1]);
          ctx.lineWidth=cap*.285*weight;
          ctx.stroke(line);
        }
      }
      ctx.restore();
    }
    ctx.resetTransform();
    ctx.globalCompositeOperation='destination-in';
    ctx.drawImage(sheet,0,0);
    ctx.globalCompositeOperation='source-over';
  }

  // A imagem completa do nome fornece a origem de cada ponto de tinta.
  renderWriting(2800);
  const textImage=document.createElement('canvas');
  textImage.width=760;
  textImage.height=530;
  textImage.getContext('2d').drawImage(canvas,0,0,760,530);
  const target=document.createElement('canvas');
  target.width=2280; target.height=1590;
  const targetContext=target.getContext('2d');
  targetContext.scale(3,3);
  targetContext.fillStyle='#fff5e4';
  targetContext.font='600 200px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  const metric=targetContext.measureText('M');
  const markWidth=metric.actualBoundingBoxLeft+metric.actualBoundingBoxRight;
  const markHeight=metric.actualBoundingBoxAscent+metric.actualBoundingBoxDescent;
  const markX=380-markWidth/2+metric.actualBoundingBoxLeft;
  const markBaseline=265+(metric.actualBoundingBoxAscent-metric.actualBoundingBoxDescent)/2;
  targetContext.fillText('M',markX,markBaseline);


  const clamp=v=>Math.max(0,Math.min(1,v));
  const smooth=t=>t*t*t*(t*(6*t-15)+10);
  const ease=t=>1-(1-t)**4;
  const timing={melt:3020,meltDuration:1450,gather:5370,gatherDuration:500,travel:6230,travelDuration:1100};
  const grid=2, W=380*grid,H=265*grid;
  const fluid=document.createElement('canvas');
  fluid.width=W; fluid.height=H;
  const fluidContext=fluid.getContext('2d');
  // Distância assinada à tinta. A interpolação opera sobre superfícies contínuas.
  function field(surface) {
    fluidContext.clearRect(0,0,W,H);
    fluidContext.drawImage(surface,0,0,W,H);
    const image=fluidContext.getImageData(0,0,W,H).data;
    const inside=new Uint8Array(W*H);
    for(let i=0;i<inside.length;i++) inside[i]=image[4*i+3]>110?1:0;
    function distance(value) {
      const d=new Float32Array(W*H);
      for(let i=0;i<d.length;i++) d[i]=inside[i]===value?0:10000;
      for(let y=0;y<H;y++) for(let x=0;x<W;x++){
        const i=y*W+x;
        if(x) d[i]=Math.min(d[i],d[i-1]+1);
        if(y) d[i]=Math.min(d[i],d[i-W]+1);
        if(x&&y) d[i]=Math.min(d[i],d[i-W-1]+1.414);
        if(x<W-1&&y) d[i]=Math.min(d[i],d[i-W+1]+1.414);
      }
      for(let y=H-1;y>=0;y--) for(let x=W-1;x>=0;x--){
        const i=y*W+x;
        if(x<W-1) d[i]=Math.min(d[i],d[i+1]+1);
        if(y<H-1) d[i]=Math.min(d[i],d[i+W]+1);
        if(x<W-1&&y<H-1) d[i]=Math.min(d[i],d[i+W+1]+1.414);
        if(x&&y<H-1) d[i]=Math.min(d[i],d[i+W-1]+1.414);
      }
      return d;
    }
    const a=distance(1),b=distance(0);
    for(let i=0;i<a.length;i++) {
      const alpha=image[4*i+3]/255;
      a[i]=(alpha>0&&alpha<1 ? .5-alpha : a[i]-b[i]+(inside[i] ? .5 : -.5))/grid;
    }
    return a;
  }
  const nameField=field(textImage), markField=field(target);
  const poolField=new Float32Array(W*H);
  const harmonicA=new Float32Array(W*H), harmonicB=new Float32Array(W*H);
  const harmonicC=new Float32Array(W*H), harmonicD=new Float32Array(W*H);
  for(let y=0;y<H;y++) for(let x=0;x<W;x++) {
    const dx=x/grid-190,dy=y/grid-132.5,i=y*W+x;
    const angle=Math.atan2(dy,dx);
    poolField[i]=Math.hypot(dx,dy)-63;
    harmonicA[i]=Math.sin(angle*2);
    harmonicB[i]=Math.cos(angle*2);
    harmonicC[i]=Math.sin(angle*3);
    harmonicD[i]=Math.cos(angle*3);
  }
  const output=options.canvas;
  const screen=output.getContext('2d');
  let viewWidth,viewHeight,dpr;
  function size(){
    viewWidth=innerWidth;viewHeight=innerHeight;
    dpr=Math.min(devicePixelRatio||1,3);
    output.width=Math.round(viewWidth*dpr);output.height=Math.round(viewHeight*dpr);
  }
  function layout(){
    const w=Math.min(viewWidth*.92,viewHeight*.94,940);
    return {s:w/760,x:(viewWidth-w)/2,y:(viewHeight-w*530/760)/2};
  }
  const surfaceField=new Float32Array(W*H);
  function sample(data,x,y) {
    x=Math.max(0,Math.min(W-1.001,x));y=Math.max(0,Math.min(H-1.001,y));
    const ix=Math.floor(x),iy=Math.floor(y),tx=x-ix,ty=y-iy,i=iy*W+ix;
    return (data[i]*(1-tx)+data[i+1]*tx)*(1-ty)+(data[i+W]*(1-tx)+data[i+W+1]*tx)*ty;
  }
  function liquid(ms) {
    const melt=smooth(clamp((ms-timing.melt)/timing.meltDuration));
    const gather=ease(clamp((ms-timing.gather)/timing.gatherDuration));
    const alive=Math.sin(Math.PI*melt);
    const spread=1-.08*alive;
    const time=elapsed/1000;
    const breathe=1.4*Math.sin(time*1.7);
    const a=2.7*Math.cos(time*.8),b=2.7*Math.sin(time*.8);
    const c=1.25*Math.cos(time*1.1),turnD=1.25*Math.sin(time*1.1);
    for(let y=0;y<H;y++) {
      const shear=Math.sin(y/grid*.022+ms*.0008)*2*alive;
      const drop=2*alive;
      for(let x=0;x<W;x++){
        const i=y*W+x;
        const ripple=a*harmonicA[i]+b*harmonicB[i]+c*harmonicC[i]+turnD*harmonicD[i]+breathe;
        const pool=poolField[i]+ripple;
        const d=gather>0 ? pool*(1-gather)+markField[i]*gather :
          sample(nameField,((x/grid-190)/spread+190+shear)*grid,y-drop*grid)*(1-melt)+pool*melt;
        surfaceField[i]=d;
      }
    }
    // Contornos vetoriais do campo, preservando a nitidez na escala da tela.
    const path=new Path2D();
    for(let y=0;y<H-1;y++) for(let x=0;x<W-1;x++){
      const i=y*W+x;
      const a0=surfaceField[i],a1=surfaceField[i+1],a2=surfaceField[i+W+1],a3=surfaceField[i+W];
      if(a0>=0&&a1>=0&&a2>=0&&a3>=0)continue;
      if(a0<0&&a1<0&&a2<0&&a3<0){
        const start=x;
        while(x<W-2&&surfaceField[y*W+x+2]<0&&surfaceField[(y+1)*W+x+2]<0)x++;
        path.rect(start,y,x-start+1,1);continue;
      }
      const values=[a0,a1,a2,a3];
      const corners=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]];
      let first=true;
      const point=(px,py)=>{if(first){path.moveTo(px,py);first=false;}else path.lineTo(px,py);};
      for(let j=0;j<4;j++){
        const k=(j+1)%4, a=values[j],b=values[k];
        if(a<0)point(...corners[j]);
        if((a<0)!==(b<0)){
          const t=a/(a-b);
          point(corners[j][0]+t*(corners[k][0]-corners[j][0]),
            corners[j][1]+t*(corners[k][1]-corners[j][1]));
        }
      }
      path.closePath();
    }
    return path;
  }
  function render(ms) {
    screen.setTransform(dpr,0,0,dpr,0,0);
    screen.clearRect(0,0,viewWidth,viewHeight);
    const {s,x,y}=layout();
    if(ms<timing.melt) {
      renderWriting(Math.min(ms,2800));
      screen.drawImage(canvas,x,y,760*s,530*s);
      return;
    }
    const travel=ease(clamp((ms-timing.travel)/timing.travelDuration));
    const destination=options.getDestination();
    const box=destination?.getBoundingClientRect();
    const finalScale=Math.min(32/markHeight,36/markWidth);
    const currentScale=s+(finalScale-s)*travel;
    const centerX=(x+380*s)*(1-travel)+(box ? box.left+box.width/2 : 40)*travel;
    const centerY=(y+265*s)*(1-travel)+(box ? box.top+box.height/2 : 36)*travel;
    // Acomodação curta da tinta, concluída antes da subida.
    const settle=clamp((ms-(timing.gather+timing.gatherDuration))/360);
    const elastic=1+.035*Math.sin(Math.PI*2*settle)*Math.exp(-3*settle);
    options.onTravel(travel);
    screen.save();
    screen.translate(centerX,centerY);
    screen.scale(currentScale*elastic,currentScale/elastic);
    const finish=timing.gather+timing.gatherDuration;
    const exact=smooth(clamp((ms-(finish-230))/170));
    if(ms<finish) {
      const path=liquid(ms);
      screen.save();
      screen.translate(-380,-265);
      screen.scale(2/grid,2/grid);
      screen.fillStyle='#fff5e4';
      screen.globalAlpha=1-exact;
      screen.fill(path);
      screen.restore();
    }
    if(exact>0) {
      // O glifo nativo acompanha a resolução efetiva da janela.
      screen.globalAlpha=exact;
      const color=destination ? getComputedStyle(destination).color : '#fff5e4';
      const rgb=color.match(/[\d.]+/g)?.slice(0,3).map(Number) ?? [255,245,228];
      const mix=smooth(clamp((travel-.55)/.45));
      screen.fillStyle='rgb('+[255,245,228].map((value,i)=>
        Math.round(value+(rgb[i]-value)*mix)).join(',')+')';
      screen.font='600 200px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
      screen.fillText('M',markX-380,markBaseline-265);
      screen.globalAlpha=1;
    }
    screen.restore();
  }
  let frame=0,position=0,previous=0,elapsed=0,disposed=false;
  size();
  function resize(){
    try {size();render(position);} catch(error) {options.onError(error);}
  }
  addEventListener('resize',resize);
  function tick(now) {
    if(disposed)return;
    const delta=previous ? Math.min(50,now-previous) : 0;
    previous=now;
    elapsed+=delta;
    position+=delta;
    if(!options.isReady()&&position>=timing.gather)position=timing.gather-1;
    try {
      render(position);
      if(position<timing.travel+timing.travelDuration)frame=requestAnimationFrame(tick);
      else options.onComplete();
    } catch(error) { options.onError(error); }
  }
  frame=requestAnimationFrame(tick);
  return ()=>{
    disposed=true;
    cancelAnimationFrame(frame);
    removeEventListener('resize',resize);
    canvas.width=canvas.height=sheet.width=sheet.height=0;
    fluid.width=fluid.height=target.width=target.height=textImage.width=textImage.height=0;
  };

}
