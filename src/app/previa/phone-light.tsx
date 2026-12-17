import PhoneInk from './phone-ink';

// A family of curves shares the same crossing behind the phone. The spacing
// opens out towards the edges, like the folds in the home wallpaper.
function contour(t: number) {
  return `M -100 ${155+415*t} C 270 ${64+705*t} 480 ${768-425*t} 860 ${453-65*t}
    S 1370 ${-44+666*t} 1700 ${238+310*t}`;
}

export default function PhoneLight() {
  // PhoneProjects is mounted after hydration for the opt-in iPhone preview.
  if(new URLSearchParams(location.search).get('fundo')==='tinta')return <PhoneInk/>;
  return <div className="phone-light" aria-hidden>
    <svg viewBox="0 0 1600 900" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id="silk" x1="0" y1="0" x2=".12" y2="1">
          <stop stopColor="#fff" stopOpacity=".25"/>
          <stop offset=".37" stopColor="#fff"/>
          <stop offset=".67" stopColor="#d3e3e9" stopOpacity=".56"/>
          <stop offset=".94" stopColor="#fff" stopOpacity=".96"/>
          <stop offset="1" stopColor="#f5fafc" stopOpacity=".12"/>
        </linearGradient>
        <linearGradient id="glint">
          <stop stopColor="#93c3ce" stopOpacity=".1"/>
          <stop offset=".24" stopColor="#fff"/>
          <stop offset=".52" stopColor="#fff" stopOpacity=".22"/>
          <stop offset=".79" stopColor="#fff"/>
          <stop offset="1" stopColor="#acc3d5" stopOpacity=".34"/>
        </linearGradient>
        <linearGradient id="pearl" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#dbe2eb" stopOpacity="0"/>
          <stop offset=".48" stopColor="#bed1df" stopOpacity=".38"/>
          <stop offset=".76" stopColor="#fff" stopOpacity=".88"/>
          <stop offset="1" stopColor="#fff" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <g className="phone-swell">
        <path d="M-100 658 C360 590 513 103 868 342 S1390 640 1700 126 V738 C1300 755 950 636 765 488 S280 764 -100 792Z" fill="url(#pearl)"/>
        <path d="M-100 658 C360 590 513 103 868 342 S1390 640 1700 126" stroke="url(#glint)" strokeWidth="2"/>
      </g>
      <g className="phone-silk">
        <path d={contour(0)+' L1700 548 C1370 622 1240 433 860 388 C480 343 270 769 -100 570Z'} fill="url(#silk)"/>
        {Array.from({length:25},(_,i)=>
          <path key={i} d={contour(i/24)} stroke="url(#glint)" strokeWidth={i===0||i===24?2:1} opacity={i===0||i===24?1:.64}/>
        )}
      </g>
    </svg>
  </div>;
}
