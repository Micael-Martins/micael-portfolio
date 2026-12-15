'use client';

import { Component, Suspense, useMemo, useEffect, useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, useGLTF } from '@react-three/drei';
import { Group, Matrix4, PMREMGenerator } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { asset } from './asset';

export type PhoneSceneProps = {
  children: ReactNode;
  progress: RefObject<number>;
  redraw: RefObject<(() => void) | null>;
  onReady: () => void;
  onFail: () => void;
};

class GraphicsBoundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function Handset({children, progress, redraw, onReady, onFail}: PhoneSceneProps) {
  const model = useGLTF(asset('iphone/device.glb'), false, false);
  const {gl, scene, invalidate, viewport, camera, size} = useThree();
  const rig = useRef<Group>(null);
  const screen = useRef<HTMLDivElement>(null);
  const firstFrame = useRef(0);
  const notified = useRef(false);
  const projection = useMemo(()=>new Matrix4(),[]);
  const oled = useMemo(()=>new Matrix4().set(
    .06681/360,0,0,-.06681/2,
    0,-.14491/781,0,.14491/2,
    0,0,1,.00440,
    0,0,0,1
  ),[]);
  // Native dimensions are in metres. The active OLED is 66.81 by 144.91 mm.
  const scale = viewport.height * .78 / .15;

  useLayoutEffect(()=>{
    redraw.current = invalidate;
    const pmrem = new PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const lighting = pmrem.fromScene(room, .04);
    scene.environment = lighting.texture;
    room.dispose();
    pmrem.dispose();
    gl.domElement.addEventListener('webglcontextlost', onFail);
    invalidate();
    return ()=>{
      gl.domElement.removeEventListener('webglcontextlost', onFail);
      scene.environment = null;
      lighting.dispose();
      redraw.current = null;
    };
  },[gl,scene,invalidate,redraw,onFail]);

  useEffect(()=>()=>cancelAnimationFrame(firstFrame.current),[]);
  useFrame(()=>{
    if (!rig.current) return;
    const t = progress.current;
    const angle = Math.PI * 2 * (t - 1);
    rig.current.rotation.set(-.14 * (1-t), angle, -.08 * (1-t));
    rig.current.position.y = viewport.height * .08 * (1-t);
    rig.current.scale.setScalar(scale * (1-.14*(1-t)));
    if (screen.current) {
      const facesViewer = Math.cos(angle) > .07;
      // Project CSS pixels into the same canvas coordinates as the OLED corners.
      // A single planar transform avoids nested CSS perspective offsets in WebKit.
      rig.current.updateWorldMatrix(true,false);
      projection.set(size.width/2,0,0,size.width/2, 0,-size.height/2,0,size.height/2,
        0,0,.001,0, 0,0,0,1)
        .multiply(camera.projectionMatrix).multiply(camera.matrixWorldInverse)
        .multiply(rig.current.matrixWorld).multiply(oled);
      screen.current.style.transform = 'matrix3d('+projection.elements.join(',')+')';
      screen.current.style.visibility = facesViewer ? 'visible' : 'hidden';
      screen.current.inert = !facesViewer;
    }
    if (!screen.current) invalidate();
    if (screen.current && !notified.current) {
      notified.current = true;
      firstFrame.current = requestAnimationFrame(onReady);
    }
  });
  return <group ref={rig} scale={scale}>
    <primitive object={model.scene} rotation-y={Math.PI}/>
    <Html calculatePosition={()=>[0,0]} zIndexRange={[4,1]}>
      <div ref={screen} style={{width:360,height:781,position:'absolute',left:0,top:0,transformOrigin:'0 0'}}>{children}</div>
    </Html>
  </group>;
}

export default function PhoneScene(props: PhoneSceneProps) {
  return <GraphicsBoundary onFail={props.onFail}>
    <Canvas frameloop="demand" dpr={[1,1.5]} camera={{position:[0,0,6],fov:35,near:.01,far:25}}
      gl={{alpha:true,antialias:true,powerPreference:'low-power'}} fallback={null}>
      <hemisphereLight intensity={1.3}/>
      <directionalLight position={[2,3,4]} intensity={2}/>
      <Suspense fallback={null}><Handset {...props}/></Suspense>
    </Canvas>
  </GraphicsBoundary>;
}
