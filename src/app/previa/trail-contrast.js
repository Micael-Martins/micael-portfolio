// Sample the same density field that paints the trail, not pointer proximity.
/**
 * @param {Float32Array} field
 * @param {number} width
 * @param {number} height
 * @param {{left:number,top:number,width:number,height:number}} box Normalized canvas bounds.
 * @param {boolean} active
 */
export function trailCoversIcon(field,width,height,box,active){
  if(width<=0 || height<=0 || box.width<=0 || box.height<=0)return false;
  let covered=0;
  const samples=[[.5,.5],[.25,.25],[.75,.25],[.25,.75],[.75,.75]];
  for(const [x,y] of samples){
    const u=box.left+box.width*x,v=box.top+box.height*y;
    if(u<0 || u>=1 || v<0 || v>=1)continue;
    const col=Math.floor(u*width),row=Math.floor(v*height);
    if(field[row*width+col]>=.58)covered++;
  }
  // Keep the current state near the moving edge to avoid colour flicker.
  return covered >= (active?2:3);
}
