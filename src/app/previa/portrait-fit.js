// Match object-fit: contain and object-position: center bottom in the image box.
/** @param {number} width @param {number} height @param {number} naturalWidth @param {number} naturalHeight */
export function portraitFit(width,height,naturalWidth,naturalHeight){
  const scale=Math.min(width/naturalWidth,height/naturalHeight);
  const w=naturalWidth*scale,h=naturalHeight*scale;
  return {x:(width-w)/2,y:height-h,width:w,height:h};
}

// Bounds of the painted area in the local, pre-perspective hero plane.
// Both the colour canvas and the image use the exact same object position.
export function portraitMask(fit,centerX,centerY,scale,x,y,scrollY){
  const height=fit.y+fit.height;
  return {
    x:centerX+(x-fit.width/2)*scale,
    y:centerY+height*scrollY+(y+fit.y-height/2)*scale,
    width:fit.width*scale,
    height:fit.height*scale,
  };
}
