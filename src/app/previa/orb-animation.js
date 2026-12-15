/**
 * Carregamento adaptativo da prévia.
 * @param {{canvas: HTMLCanvasElement, isReady: ()=>boolean,
 * getDestination: ()=>HTMLElement|null, onTravel:(progress:number,x:number,y:number)=>void,
 * onCue?:(cue:import('./intro-sound').Cue)=>void,
 * onComplete:()=>void, onError:(error:unknown)=>void}} options
 * @returns {()=>void}
 */
export function startOrbIntro(options) {

  // The last loading frame is also the source shape for the liquid transition.
  const textImage=document.createElement('canvas');
  textImage.width=760;
  textImage.height=530;
  const label=textImage.getContext('2d');
  const loadingFont='600 82px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
  label.font=loadingFont;
  const word='Carregando';
  const left=(760-label.measureText(word).width-72)/2;
  const dots=left+label.measureText(word).width+20;
  function drawLoading(context,ms){
    context.font=loadingFont;
    context.fillStyle='#fff5e4';
    context.fillText(word,left,286);
    for(let i=0;i<3;i++){
      const phase=Math.min(1,Math.max(0,(ms-120*i)/460));
      const lift=Math.sin(Math.PI*phase);
      context.beginPath();
      context.arc(dots+i*23,280-14*lift,6+lift,0,2*Math.PI);
      context.fill();
    }
  }
  drawLoading(label,800);
  const target=document.createElement('canvas');
  target.width=760; target.height=530;
  const targetContext=target.getContext('2d');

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
  const timing={melt:780,meltDuration:710,gather:1980,gatherDuration:480,travel:2680,travelDuration:980};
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
  const loadingField=field(textImage), markField=field(target);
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
    dpr=Math.min(devicePixelRatio||1,2);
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
    const gather=smooth(clamp((ms-timing.gather)/timing.gatherDuration));
    const alive=Math.sin(Math.PI*melt);
    const spread=1-.34*melt;
    const time=elapsed/1000;
    const breathe=3.4*Math.sin(time*4.2);
    const a=5*Math.cos(time*2.6),b=5*Math.sin(time*2.6);
    const c=3*Math.cos(time*3.4),turnD=3*Math.sin(time*3.4);
    // Once the loading label has collapsed, only the central region can contain ink.
    const pad=melt===1 ? 96*grid : 0;
    const top=40*grid;
    for(let y=top;y<H-top;y++) {
      const shear=Math.sin(y/grid*.022+ms*.0008)*2*alive;
      const drop=5*alive;
      for(let x=pad;x<W-pad;x++){
        const i=y*W+x;
        const ripple=a*harmonicA[i]+b*harmonicB[i]+c*harmonicC[i]+turnD*harmonicD[i]+breathe;
        const pool=poolField[i]+ripple;
        const d=melt===1 ? pool*(1-gather)+markField[i]*gather :
          sample(loadingField,((x/grid-190)/spread+190+shear)*grid,y-drop*grid)*(1-melt)+pool*melt;
        surfaceField[i]=d;
      }
    }
    // Contornos vetoriais do campo, preservando a nitidez na escala da tela.
    const path=new Path2D();
    for(let y=top;y<H-top-1;y++) for(let x=pad;x<W-pad-1;x++){
      const i=y*W+x;
      const a0=surfaceField[i],a1=surfaceField[i+1],a2=surfaceField[i+W+1],a3=surfaceField[i+W];
      if(a0>=0&&a1>=0&&a2>=0&&a3>=0)continue;
      if(a0<0&&a1<0&&a2<0&&a3<0){
        const start=x;
        while(x<W-2&&surfaceField[y*W+x+2]<0&&surfaceField[(y+1)*W+x+2]<0)x++;
        path.rect(start,y,x-start+1,1);continue;
      }
      // Trace the same four edges without allocating arrays and a closure per cell.
      if(a0<0)path.moveTo(x,y);
      if((a0<0)!==(a1<0)){
        const edge=x+a0/(a0-a1);
        if(a0<0)path.lineTo(edge,y);else path.moveTo(edge,y);
      }
      if(a1<0)path.lineTo(x+1,y);
      if((a1<0)!==(a2<0)){
        const edge=y+a1/(a1-a2);
        if(a0>=0 && a1>=0)path.moveTo(x+1,edge);else path.lineTo(x+1,edge);
      }
      if(a2<0)path.lineTo(x+1,y+1);
      if((a2<0)!==(a3<0)){
        const edge=x+1-a2/(a2-a3);
        if(a0>=0 && a1>=0 && a2>=0)path.moveTo(edge,y+1);else path.lineTo(edge,y+1);
      }
      if(a3<0)path.lineTo(x,y+1);
      if((a3<0)!==(a0<0))path.lineTo(x,y+1-a3/(a3-a0));
      path.closePath();
    }
    return path;
  }
  function render(ms) {
    screen.setTransform(dpr,0,0,dpr,0,0);
    screen.clearRect(0,0,viewWidth,viewHeight);
    const {s,x,y}=layout();
    if(ms<timing.melt) {
      screen.save();
      screen.translate(x,y);
      screen.scale(s,s);
      drawLoading(screen,elapsed%timing.melt);
      screen.restore();
      return;
    }
    const flight=clamp((ms-timing.travel)/timing.travelDuration);
    const travel=smooth(flight);
    const destination=options.getDestination();
    const box=destination?.getBoundingClientRect();
    const finalScale=Math.min(32/markHeight,36/markWidth);
    const currentScale=s+(finalScale-s)*travel;
    const centerX=(x+380*s)*(1-travel)+(box ? box.left+box.width/2 : 40)*travel;
    const centerY=(y+265*s)*(1-travel)+(box ? box.top+box.height/2 : 36)*travel;
    // Acomodação curta da tinta, concluída antes da subida.
    const settle=clamp((ms-(timing.gather+timing.gatherDuration))/360);
    const elastic=1+.035*Math.sin(Math.PI*2*settle)*Math.exp(-3*settle);
    options.onTravel(travel,centerX,centerY);
    screen.save();
    screen.translate(centerX,centerY);
    screen.scale(currentScale*elastic,currentScale/elastic);
    const finish=timing.gather+timing.gatherDuration;
    const exact=smooth(clamp((ms-(finish-230))/170));
    if(exact<1) {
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
      const mix=smooth(clamp((travel-.80)/.18));
      screen.fillStyle='rgb('+[255,245,228].map((value,i)=>
        Math.round(value+(rgb[i]-value)*mix)).join(',')+')';
      screen.font='600 200px -apple-system, BlinkMacSystemFont, system-ui, sans-serif';
      screen.fillText('M',markX-380,markBaseline-265);
      screen.globalAlpha=1;
    }
    screen.restore();
    if(travel>0 && travel<1){
      // Small droplets rise from the moving M and evaporate before it docks.
      screen.save();
      screen.fillStyle='#fff5e4';
      for(let i=0;i<17;i++){
        const phase=(i*.61803398875)%1;
        const progress=clamp((flight-phase*.58)/.42);
        if(progress<=0||progress>=1)continue;
        const drift=Math.sin(i*23.71)*(34+currentScale*75);
        const px=centerX+drift*(1+progress*.5);
        const py=centerY+34-progress*(70+phase*82);
        screen.globalAlpha=.78*Math.sin(Math.PI*progress)*(1-travel*.55);
        screen.beginPath();
        screen.arc(px,py,(1.2+(i%4)*.65)*(1-progress*.45),0,Math.PI*2);
        screen.fill();
      }
      screen.restore();
    }
  }
  let frame=0,position=0,previous=0,elapsed=0,disposed=false;
  size();
  function resize(){
    try {size();render(position);} catch(error) {options.onError(error);}
  }
  addEventListener('resize',resize);
  const cues=[[0,'dots'],[timing.melt,'melt'],[timing.melt+timing.meltDuration,'orb'],
    [timing.gather,'mark'],[timing.travel,'rise'],[timing.travel+timing.travelDuration-245,'land']];
  let nextCue=0;
  function tick(now) {
    if(disposed)return;
    const delta=previous ? Math.min(50,now-previous) : 0;
    previous=now;
    elapsed+=delta;
    // Stay on the moving loading dots for as long as the first screen needs.
    // The liquid transition and the flight keep their original full duration.
    if(position<timing.melt && !options.isReady())position=Math.min(timing.melt-1,position+delta);
    else position+=delta;
    try {
      render(position);
      while(nextCue<cues.length && position>=cues[nextCue][0]){
        options.onCue?.(cues[nextCue][1]);
        nextCue++;
      }
      if(position<timing.travel+timing.travelDuration)frame=requestAnimationFrame(tick);
      else options.onComplete();
    } catch(error) { options.onError(error); }
  }
  frame=requestAnimationFrame(tick);
  return ()=>{
    disposed=true;
    cancelAnimationFrame(frame);
    removeEventListener('resize',resize);

    fluid.width=fluid.height=target.width=target.height=textImage.width=textImage.height=0;
  };

}
