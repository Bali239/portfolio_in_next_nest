'use client';

import { Component, ReactNode, Suspense, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, OrbitControls, useGLTF } from '@react-three/drei';
import type { Group } from 'three';

const MODEL_URL = '/models/portfolio-model.glb';

interface SceneErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

class SceneErrorBoundary extends Component<SceneErrorBoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function PortfolioModel({ reducedMotion }: { reducedMotion: boolean }) {
  const model = useGLTF(MODEL_URL);
  const group = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!reducedMotion && group.current) {
      group.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={group}>
      <Center>
        <primitive object={model.scene} />
      </Center>
    </group>
  );
}

function SceneFallback() {
  return (
    <div className="model-fallback" role="status">
      <div className="model-orbit" aria-hidden="true" />
      <p>3D model ready for placement</p>
      <span>Add portfolio-model.glb to public/models</span>
    </div>
  );
}

const subscribeToMotionPreference = (onChange: () => void) => {
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  motionQuery.addEventListener('change', onChange);
  return () => motionQuery.removeEventListener('change', onChange);
};

const getMotionPreference = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function PortfolioScene() {
  const [supported] = useState(() => {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  });
  const [modelAvailable, setModelAvailable] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    () => false,
  );

  useEffect(() => {
    void fetch(MODEL_URL, { method: 'HEAD' })
      .then((response) => setModelAvailable(response.ok))
      .catch(() => setModelAvailable(false));
  }, []);


  if (!supported || !modelAvailable) {
    return <SceneFallback />;
  }

  return (
    <div className="model-canvas" aria-label="Interactive 3D portfolio model">
      <SceneErrorBoundary fallback={<SceneFallback />}>
        <Suspense fallback={<div className="model-loading" aria-label="Loading 3D model" />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5], fov: 42 }}
            gl={{ alpha: true, antialias: true }}
          >
            <ambientLight intensity={1.4} />
            <directionalLight position={[3, 5, 4]} intensity={2.2} />
            <PortfolioModel reducedMotion={reducedMotion} />
            <OrbitControls
              makeDefault
              enablePan={false}
              enableZoom={false}
              minPolarAngle={Math.PI / 2.8}
              maxPolarAngle={Math.PI / 1.65}
            />
          </Canvas>
        </Suspense>
      </SceneErrorBoundary>
    </div>
  );
}
