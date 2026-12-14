// Match object-fit: contain and object-position: center bottom in the image box.
/** @param {number} width @param {number} height @param {number} naturalWidth @param {number} naturalHeight */
export function portraitFit(width,height,naturalWidth,naturalHeight){
  const scale=Math.min(width/naturalWidth,height/naturalHeight);
  const w=naturalWidth*scale,h=naturalHeight*scale;
  return {x:(width-w)/2,y:height-h,width:w,height:h};
}
