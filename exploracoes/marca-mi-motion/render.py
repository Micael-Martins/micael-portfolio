from PIL import Image, ImageDraw
from pathlib import Path
import math
ROOT=Path(__file__).parent
(ROOT/'frames').mkdir(exist_ok=True)
W,H,S,FPS,N=1280,800,2,60,360
A=(490,540); B=(490,245); C=(625,425); D=(758,245); E=(788,285); F=(788,540)
def bez(u,x1=.77,y1=0,x2=.175,y2=1):
 if u<=0:return 0
 if u>=1:return 1
 lo,hi=0.,1.
 for _ in range(20):
  t=(lo+hi)/2;x=3*(1-t)**2*t*x1+3*(1-t)*t*t*x2+t**3
  if x<u:lo=t
  else:hi=t
 return 3*(1-t)**2*t*y1+3*(1-t)*t*t*y2+t**3

def phase(t,start,dur):return max(0,min(1,(t-start)/dur))
def lerp(a,b,u):return (a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u)
def state(t):
 # three distinct hand gestures, then a lifted pen and a fast final stroke
 us=[bez(phase(t,.55,.72)),bez(phase(t,1.20,.60)),bez(phase(t,1.74,.68))]
 v=phase(t,2.70,.38)
 # quintic ease-in gives the requested accelerating downstroke
 vi=v**2.4
 return us,vi

def render(t):
 im=Image.new('RGB',(W*S,H*S),'white'); d=ImageDraw.Draw(im)
 # a restrained camera push accompanies the drawing, then settles after the impact
 z=1+.045*bez(phase(t,.5,2.7)); impact=phase(t,3.08,.40)
 dy=3*math.exp(-impact*7)*math.sin(impact*math.pi*2) if 3.08<t<3.48 else 0
 def pt(p):return ((640+(p[0]-640)*z)*S,(400+(p[1]-400)*z+dy)*S)
 def seg(a,b,w=38):
  d.line([pt(a),pt(b)],fill=(17,17,17),width=round(w*z*S))
  # tight, softly rounded terminals without a bulbous pen tip
  r=w*z*S/2
  for p in [a,b]:
   x,y=pt(p);d.ellipse((x-r,y-r,x+r,y+r),fill=(17,17,17))
 us,v=state(t)
 for (a,b),u in zip([(A,B),(B,C),(C,D)],us):
  if u>0:seg(a,lerp(a,b,u))
 if v>0:seg(E,lerp(E,F,v))
 # pen-lift is expressed by an uninked gap; no cursor or pencil graphic
 return im.resize((W,H),Image.Resampling.LANCZOS)
for i in range(N):
 im=render(i/FPS);im.save(ROOT/'frames'/f'{i:04}.png')
 if i in [52,94,130,158,178,205,300]:im.save(ROOT/f'check-{i:03}.png')
render(5).save(ROOT/'assinatura-mi.png')
# lightweight looping preview
frames=[Image.open(ROOT/'frames'/f'{i:04}.png').resize((640,400)) for i in range(0,N,3)]
frames[0].save(ROOT/'assinatura-mi-preview.gif',save_all=True,append_images=frames[1:],duration=50,loop=0)
print('Rendered 360 frames, 1280x800, 60 fps')
