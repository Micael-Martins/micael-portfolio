'use client';

import { Component, Suspense, useMemo, useEffect, useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { Group, Matrix4, PMREMGenerator } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { asset } from './asset';

export type PhoneSceneProps = {
  screen: RefObject<HTMLDivElement | null>;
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

function Handset({screen, progress, redraw, onReady, onFail}: PhoneSceneProps) {
  const model = useGLTF(asset('iphone/device.glb'), false, false);
  const {gl, scene, invalidate, viewport, camera, size} = useThree();
  const rig = useRef<Group>(null);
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
  // The canvas fills the stage. Keep perspective overshoot inside it, with
  // clearance for the fixed navigation and the title on portrait tablets.
  const height = Math.min(size.height * .78, size.height - 128, size.width * 1.22);
  const units = viewport.height / size.height;
  const scale = height * units / .15;
  const offset = Math.max(0, (height - size.height) / 2 + 86) + 8;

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

  useEffect(()=>()=>{
    cancelAnimationFrame(firstFrame.current);
    // Effect replay may cancel readiness after the first rendered frame.
    // Allow the following mount/frame to notify the parent again.
    notified.current=false;
  },[]);
  useFrame(()=>{
    if (!rig.current) return;
    const t = progress.current;
    const angle = Math.PI * 2 * (t - 1);
    rig.current.rotation.set(-.14 * (1-t), angle, -.08 * (1-t));
    rig.current.position.set(
      -.065 * viewport.width * (1-t) ** 2,
      units * (height * .028 * (1-t) - offset), 0
    );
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
      // Only the x/y plane is drawn. Drop the GL depth column and
      // normalize homogeneous coordinates before handing them to CSS.
      const m = projection.elements;
      projection.multiplyScalar(1/m[15]);
      m[2]=m[6]=m[8]=m[9]=m[11]=m[14]=0;
      m[10]=1;
      screen.current.style.setProperty('--projection', 'matrix3d('+m.join(',')+')');
      screen.current.style.setProperty('--screen-visibility', facesViewer ? 'visible' : 'hidden');
    }
    if (!screen.current) invalidate();
    if (screen.current && !notified.current) {
      notified.current = true;
      firstFrame.current = requestAnimationFrame(onReady);
    }
  });
  return <group ref={rig} scale={scale}>
    <primitive object={model.scene} rotation-y={Math.PI}/>
  </group>;
}

export default function PhoneScene(props: PhoneSceneProps) {
  // WebKit can flatten CSS perspective while WebGL still projects it.
  // Use a matching parallel projection for both layers on that engine.
  const parallel = navigator.vendor === 'Apple Computer, Inc.';
  return <GraphicsBoundary onFail={props.onFail}>
    <Canvas frameloop="demand" dpr={[1,1.5]} orthographic={parallel}
      camera={parallel ? {position:[0,0,20],zoom:200,near:.01,far:100} : {position:[0,0,6],fov:35,near:.01,far:25}}
      gl={{alpha:true,antialias:true,powerPreference:'low-power'}} fallback={null}>
      <hemisphereLight intensity={1.3}/>
      <directionalLight position={[2,3,4]} intensity={2}/>
      <Suspense fallback={null}><Handset {...props}/></Suspense>
    </Canvas>
  </GraphicsBoundary>;
}
