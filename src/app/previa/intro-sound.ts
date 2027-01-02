import { asset } from './asset';
export type Cue = 'dots' | 'melt' | 'orb' | 'mark' | 'rise' | 'land';

// Two whole tones, shared by the opening and every interactive note.
const transpose=2**(4/12);

// Short resonances and a filtered impact give the keys a soft mechanical attack.
function makeKey(context:AudioContext){
  const rate=context.sampleRate;
  const buffer=context.createBuffer(1,Math.ceil(rate*.115),rate);
  const samples=buffer.getChannelData(0);
  let seed=71, low=0, high=0;
  const pole=(hz:number)=>1-Math.exp(-2*Math.PI*hz/rate);
  const upper=pole(1030), lower=pole(510);
  for(let i=0;i<samples.length;i++){
    const t=i/rate;
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    const noise=seed/2147483648-1;
    high+=upper*(noise-high);
    low+=lower*(high-low);
    const contact=(high-low)*.88*Math.exp(-t*155);
    const ring=(hz:number,decay:number)=>Math.sin(2*Math.PI*hz*t)*Math.exp(-decay*t);
    const wood=.32*ring(408,67)+.18*ring(673,98)+.09*ring(1021,160);
    const release=t>.015 ? .09*Math.sin(2*Math.PI*343*(t-.015))*Math.exp(-115*(t-.015)):0;
    samples[i]=(contact+wood+release)*Math.min(1,t/.0012)*Math.min(1,(.115-t)/.008);
  }
  return buffer;
}

export function createIntroSound(){
  const context=new AudioContext();
  const master=context.createGain();

  const warmth=context.createBiquadFilter();
  warmth.type='lowpass';
  warmth.frequency.value=490*transpose;
  warmth.Q.value=-3;
  const output=context.createGain();
  output.gain.value=.36;
  output.connect(context.destination);

  master.connect(warmth).connect(output);
  let closed=false;
  const key=makeKey(context);
  const samples:Partial<Record<"tap"|"snap"|"appClick"|"appHover"|"tabBar"|"letsTalkButton",AudioBuffer>>={};
  const request=new AbortController();
  // A missed download must never delay the opening or replay a stale hover.
  for(const name of ['tap','snap','appClick','appHover','tabBar','letsTalkButton'] as const){
    const file=name==='tap' || name==='snap' ? 'audio/'+name+'.wav' : 'audio/sfx/'+name+'.mp3';
    void fetch(asset(file),{signal:request.signal})
    .then(response=>{
      if(!response.ok)throw new Error('Sample unavailable');
      return response.arrayBuffer();
    })
    .then(bytes=>context.decodeAudioData(bytes))
    .then(buffer=>{if(!closed)samples[name]=buffer})
    .catch(()=>{});
  }
  function strike(buffer:AudioBuffer,volume:number,rate=1){
    const source=context.createBufferSource();
    source.buffer=buffer;
    source.playbackRate.value=rate;
    const gain=context.createGain();
    gain.gain.value=volume;
    source.connect(gain).connect(output);
    source.start();
  }
  const intro=context.createGain();
  intro.connect(master);
  let lastHover=-Infinity;

  const visited=new Set<number>();
  // D3, F#3, A3, B3, D4. The fifth note resolves over a low D major chord.
  const steps=[146.83,185,220,246.94,293.66];

  function tone(from:number,to:number,delay:number,duration:number,volume:number,attack=.022,bus=intro){
    const start=context.currentTime+delay;
    const voice=context.createOscillator();
    const envelope=context.createGain();
    voice.frequency.setValueAtTime(from*transpose,start);
    voice.frequency.exponentialRampToValueAtTime(to*transpose,start+duration*.62);
    envelope.gain.setValueAtTime(0,start);
    envelope.gain.linearRampToValueAtTime(volume,start+attack);
    envelope.gain.exponentialRampToValueAtTime(volume*.14,start+duration*.63);
    envelope.gain.exponentialRampToValueAtTime(.0001,start+duration);
    voice.connect(envelope).connect(bus);
    voice.start(start);
    voice.stop(start+duration);
  }

  function play(cue:Cue){
    if(closed || context.state!=='running')return;
    switch(cue){
      case 'dots':
        [146.83,185,220].forEach((hz,i)=>tone(hz*1.04,hz,.12*i,.26,.14));
        break;
      case 'melt':
        tone(185,98,0,.78,.19,.14);
        tone(277.18,146.83,.04,.68,.095,.16);
        break;
      case 'orb':
        tone(164.81,110,0,.53,.23,.038);
        tone(138.59,185,.045,.34,.16,.036);
        tone(196,220,.16,.36,.105,.042);
        break;
      case 'mark':
        tone(110,110,0,.65,.18,.08);
        tone(164.81,164.81,.04,.56,.15,.09);
        break;
      case 'rise':
        tone(110,185,0,.65,.11,.18);
        tone(164.81,246.94,.06,.57,.065,.18);
        break;
      case 'land':
        // The last note lands as the backdrop closes, then rings into the hero.
        tone(185,185,0,.31,.12,.012);
        tone(220,220,.095,.35,.135,.012);
        tone(293.66,293.66,.219,.64,.175,.026);
        tone(146.83,146.83,.219,.72,.115,.035);
        tone(369.99,369.99,.225,.49,.06,.04);
        break;
    }
  }

  let lastLogo=-Infinity, presses=0;
  function click(level:number,rate=1){
    strike(samples.tap??key,samples.tap ? level : level*.15,rate);
  }
  function interaction(kind:'hover'|'journey'|'tech'|'topic'|'logo'|'appClick'|'tabBar'|'letsTalkButton',index:number){
    if(closed)return;
    if(context.state!=='running'){
      if(kind==='hover' || kind==='journey')return;
      const started=performance.now();
      void context.resume().then(()=>{
        if(context.state==='running' && performance.now()-started<180)interaction(kind,index);
      }).catch(()=>{});
      return;
    }
    if(kind==='appClick' || kind==='tabBar' || kind==='letsTalkButton'){
      const sample=samples[kind];
      if(sample)strike(sample,kind==='appClick' ? .55 : .4,kind==='tabBar' ? 2**(-3/12) : 1);
      return;
    }
    if(kind==='logo'){
      const gap=context.currentTime-lastLogo;
      lastLogo=context.currentTime;
      presses=gap>.75 ? 1 : presses+1;
      click(gap<.1 ? .32 : .58,.9+presses*.035);
      if(presses===3){
        // An echo of the orb, played backwards.
        tone(110,164.81,0,.24,.095,.018,master);
        tone(185,220,.065,.21,.075,.022,master);
      }else if(presses===5){
        [293.66,220,185,293.66].forEach((hz,i)=>
          tone(hz,hz,i*.09,i===3 ? .46 : .19,.105,.014,master));
        presses=0;
      }
      return;
    }
    if(kind==='journey'){
      const gap=context.currentTime-lastHover;
      if(gap<.115)return;
      lastHover=context.currentTime;
      const level=gap<.35 ? .29 : .43;
      if(samples.snap)strike(samples.snap,level,1+(index%3-1)*.025);
      else click(level,1.14);
      return;
    }
    if(kind==='hover'){
      const gap=context.currentTime-lastHover;
      if(gap<.16)return;
      lastHover=context.currentTime;
      const level=gap<.38 ? .38 : .56;
      if(samples.appHover)strike(samples.appHover,level,[.96,1,1.03][index]);
      return;
    }

    if(kind==='topic'){
      const note=[146.83,164.81,185,220,246.94][index];
      click(.47);
      tone(note*1.04,note,.008,.12,.055,.012,master);
      return;
    }

    // Repeated presses echo the current step without unlocking another.
    const repeated=visited.has(index);
    visited.add(index);
    const note=steps[visited.size-1];
    const final=visited.size===steps.length;
    click(.61,.94+.03*visited.size);
    tone(note*1.015,note,.008,final ? .46 : .19,repeated ? .055 : .095,.014,master);
    tone(note/2,note/2,.012,final ? .5 : .21,.054,.018,master);
    if(final){
      tone(185,185,.032,.45,.065,.036,master);
      tone(220,220,.055,.41,.055,.04,master);
      visited.clear();
    }
  }
  function endIntro(){
    if(!closed)intro.gain.setTargetAtTime(0,context.currentTime,.009);
  }
  function stop(){
    if(closed)return;
    closed=true;
    request.abort();
    output.gain.setTargetAtTime(0,context.currentTime,.009);
    window.setTimeout(()=>void context.close().catch(()=>{}),60);
  }
  return {context,play,stop,interaction,endIntro};
}
