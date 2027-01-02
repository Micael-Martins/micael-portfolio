"use client";

// Apple Hello Effect by Chánh Đại (@ncdai), MIT. Adapted for scroll and glass.
import { useId, type ComponentProps } from 'react';
import { motion, useTransform, type MotionValue } from 'motion/react';

type Props = ComponentProps<typeof motion.svg> & {
  speed?: number;
  onAnimationComplete?: () => void;
};
type Stroke = [path: string, start: number, duration: number, ease?: 'easeInOut' | 'easeOut'];

const english: Stroke[] = [
  ['M8.69214 166.553C36.2393 151.239 61.3409 131.548 89.8191 98.0295C109.203 75.1488 119.625 49.0228 120.122 31.0026C120.37 17.6036 113.836 7.43883 101.759 7.43883C88.3598 7.43883 79.9231 17.6036 74.7122 40.9363C69.005 66.5793 64.7866 96.0036 54.1166 190.356',0,.8],
  ['M55.1624 181.135C60.6251 133.114 81.4118 98.0479 107.963 98.0479C123.844 98.0479 133.937 110.703 131.071 128.817C129.457 139.487 127.587 150.405 125.408 163.06C122.869 178.941 130.128 191.348 152.122 191.348C184.197 191.348 219.189 173.523 237.097 145.915C243.198 136.509 245.68 128.073 245.928 119.884C246.176 104.996 237.739 93.8296 222.851 93.8296C203.992 93.8296 189.6 115.17 189.6 142.465C189.6 171.745 205.481 192.341 239.208 192.341C285.066 192.341 335.86 137.292 359.199 75.8585C365.788 58.513 368.26 42.4065 368.26 31.1512C368.26 17.8057 364.042 7.55823 352.131 7.55823C340.469 7.55823 332.777 16.6141 325.829 30.9129C317.688 47.4967 311.667 71.4162 309.203 98.4549C303 166.301 316.896 191.348 349.936 191.348C390 191.348 434.542 135.534 457.286 75.6686C463.803 58.513 466.275 42.4065 466.275 31.1512C466.275 17.8057 462.057 7.55823 450.146 7.55823C438.484 7.55823 430.792 16.6141 423.844 30.9129C415.703 47.4967 409.682 71.4162 407.218 98.4549C401.015 166.301 414.911 191.348 444.416 191.348C473.874 191.348 489.877 165.67 499.471 138.402C508.955 111.447 520.618 94.8221 544.935 94.8221C565.035 94.8221 580.916 109.71 580.916 137.75C580.916 168.768 560.792 192.093 535.362 192.341C512.984 192.589 498.285 174.475 499.774 147.179C501.511 116.907 519.873 94.8221 543.943 94.8221C557.839 94.8221 569.51 100.999 578.682 107.725C603.549 125.866 622.709 114.656 630.047 96.7186',.7,2.8],
];

function Script({ strokes, title, viewWidth, speed = 1, className = '', onAnimationComplete, ...props }:
  Props & { strokes: Stroke[]; title: string; viewWidth: number }) {
  return <motion.svg viewBox={`0 0 ${viewWidth} 200`} fill="none" stroke="currentColor" strokeWidth={14.8883}
    strokeLinecap="round" className={`h-20 ${className}`} exit={{opacity:0}} transition={{duration:.5}} {...props}>
    <title>{title}</title>
    {strokes.map(([d,start,duration,ease='easeInOut'],i) =>
      <motion.path key={i} d={d} initial={{pathLength:0,opacity:0}} animate={{pathLength:1,opacity:1}}
        className={title==='xin chào' && i===strokes.length-1 ? 'stroke-yellow-400' : undefined}
        transition={{duration:duration*speed,delay:start*speed,ease,
          opacity:{duration:Math.min(.7,duration/2)*speed,delay:start*speed}}}
        onAnimationComplete={i===strokes.length-1 ? onAnimationComplete : undefined}/>)}
  </motion.svg>;
}

export function AppleHelloEnglishEffect(props:Props) {
  return <Script strokes={english} title="hello" viewWidth={638} {...props}/>;
}

function GlassStroke({ stroke:[d,start,duration], progress, glass }:{
  stroke:Stroke; progress:MotionValue<number>; glass:string;
}) {
  const pathLength = useTransform(progress, [start/3.5, (start+duration)/3.5], [0,1]);
  const opacity = useTransform(pathLength,[0,.045],[0,1]);
  return <motion.g style={{opacity}}>
    <motion.path d={d} style={{pathLength}} stroke="#eefaff" strokeWidth={19}/>
    <motion.path d={d} style={{pathLength}} stroke={glass} strokeWidth={15}/>
    <motion.path d={d} style={{pathLength}} transform="translate(0 -4)" stroke="#fff" strokeOpacity={.56} strokeWidth={3}/>
  </motion.g>;
}

export function AppleHelloGlass({progress}:{progress:MotionValue<number>}) {
  const id = useId();
  return <svg className="phone-hello" aria-hidden viewBox="-4 -4 646 208" fill="none" strokeLinecap="round">
    <defs>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="126" y2="208" spreadMethod="reflect">
        <stop stopColor="#fcffff"/>
        <stop offset=".23" stopColor="#94b9d8"/>
        <stop offset=".4" stopColor="#faffff"/>
        <stop offset=".56" stopColor="#badfe8"/>
        <stop offset=".72" stopColor="#6482a4"/>
        <stop offset=".86" stopColor="#d8eef9"/>
        <stop offset="1" stopColor="#fff"/>
      </linearGradient>
    </defs>
    {english.map((stroke,i)=><GlassStroke key={i} stroke={stroke} progress={progress} glass={`url(#${id})`}/>)}
  </svg>;
}

const vietnamese: Stroke[] = [
  ['M102.233 96.2277C75.6823 127.245 45.1612 158.759 11.4143 190.521',0,.3],
  ['M7.69214 116.575C9.67725 105.16 16.8733 95.7311 28.5358 95.7311C40.4465 95.7311 46.8981 105.408 53.3497 124.019C56.7409 133.283 60.1322 142.547 63.5234 151.81C73.689 179.58 81.1988 191.513 100.855 191.513C128.722 191.513 154.043 159.148 161.595 118.502C162.929 111.321 164.774 103.736 166.043 96.2273',.4,.7],
  ['M166.043 96.2273C163.191 113.101 160.565 126.997 158.92 139.404C157.989 147.592 157.544 154.54 157.596 161.488C157.729 179.354 164.764 191.513 182.695 191.513C209.39 191.513 236.181 159.123 243.73 118.5C245.064 111.321 247.012 103.759 248.139 96.2273',1,.5,'easeOut'],
  ['M248.139 96.2278C243.424 127.741 239.454 158.759 234.491 190.272',1.5,.3,'easeOut'],
  ['M237.873 167.951C244.704 121.32 265.508 94.2422 290.322 94.2422C307.692 94.2422 316.625 106.153 315.136 123.026C313.896 135.681 309.677 150.322 308.685 162.729C307.444 179.85 316.499 191.513 330.769 191.513C348.722 191.513 359.309 179.314 364.143 165.965',1.8,.9,'easeOut'],
  ['M535.91 109.876C531.265 100.446 520.943 93.4984 505.459 93.4984C476.516 93.4984 462.044 117.816 462.044 143.374C462.044 171.503 482.265 192.506 511.307 192.506C559.762 192.506 592.902 136.708 621.581 97.8807C640.764 71.9101 649.874 49.2359 650.372 31.1674C650.62 17.7684 644.168 7.60362 632.01 7.60362C618.61 7.60362 610.173 17.7684 604.963 41.1011C599.255 66.7441 595.037 96.1684 584.367 190.521',2.6,1.1],
  ['M585.413 181.299C590.677 135.025 611.663 98.2125 638.213 98.2125C654.094 98.2125 664.187 110.868 661.321 128.982C659.708 139.652 656.794 152.059 655.128 164.217C653.102 179.602 658.89 191.513 676.813 191.513C702.178 191.513 717.375 164.077 725.613 135.196',3.6,1],
  ['M803.871 112.995C799.007 101.8 788.666 94.2423 772.207 94.2423C744.912 94.2423 724.398 121.538 723.052 150.818C721.878 177.617 734.244 192.681 751.857 192.505C776.858 192.255 795.234 167.699 803.437 115.742C804.449 109.332 805.498 102.638 806.51 96.2274',4.6,.8,'easeOut'],
  ['M806.51 96.2274C805.486 102.73 804.461 109.232 803.436 115.735C798.955 144.175 796.887 155.395 797.109 162.729C797.628 179.85 803.785 191.513 820.064 191.513C842.563 191.513 860.966 164.721 870.266 138.289C879.653 111.612 891.315 94.9867 915.633 94.9867C935.732 94.9867 951.613 109.875 951.613 137.915C951.613 168.932 931.489 192.257 906.059 192.505C883.681 192.753 868.983 174.639 870.471 147.344C872.208 117.071 890.571 94.9867 914.64 94.9867C928.536 94.9867 940.207 101.164 949.38 107.89C974.247 126.031 993.407 114.82 1000.74 96.8832',5.4,1.5,'easeOut'],
  ['M763.027 19.3039C768.734 34.6886 780.397 48.3362 792.059 55.5322',7,.8],
];

export function AppleHelloVietnameseEffect(props:Props) {
  return <Script strokes={vietnamese} title="xin chào" viewWidth={1009} {...props}/>;
}
