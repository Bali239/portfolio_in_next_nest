
'use client';

import {
  Component,
  Suspense,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

import { Canvas, useFrame } from '@react-three/fiber';
import {
  Center,
  Html,
  OrbitControls,
  useGLTF,
} from '@react-three/drei';

import type { Group } from 'three';

const MODEL_URL = '/models/portfolio-model.glb';

interface SceneErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

class SceneErrorBoundary extends Component<
  SceneErrorBoundaryProps,
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

function SceneLoading() {
  return (
    <Html center>
      <div className="model-loading" role="status">
        <span className="model-loading-indicator" />
        <span>Loading 3D experience</span>
      </div>
    </Html>
  );
}

function PortfolioModel({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const { scene } = useGLTF(MODEL_URL);
  const group = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return;

    // Limit rotation speed during frame drops.
    group.current.rotation.y += Math.min(delta, 0.05) * 0.12;
  });

  return (
    <group ref={group}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

function SceneFallback() {
  return (
    <div className="model-fallback" role="status">
      <div className="model-orbit" aria-hidden="true" />

      <div className="model-fallback-content">
        <span className="model-fallback-label">
          3D EXPERIENCE
        </span>

        <p>Interactive model unavailable</p>

        <span>
          The 3D model could not be loaded.
        </span>
      </div>
    </div>
  );
}

const subscribeToMotionPreference = (onChange: () => void) => {
  const query = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  );

  query.addEventListener('change', onChange);

  return () => query.removeEventListener('change', onChange);
};

const getMotionPreference = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const getServerMotionPreference = () => false;

let cachedWebGLSupport: boolean | null = null;

function detectWebGLSupport() {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (typeof document === 'undefined') return null;

  try {
    const canvas = document.createElement('canvas');
    const context =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl');

    cachedWebGLSupport = Boolean(context);

    const gl = context as WebGLRenderingContext | null;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    cachedWebGLSupport = false;
  }

  return cachedWebGLSupport;
}

const subscribeNoop = () => () => {};
const getServerWebGLSupport = () => null;

function useWebGLSupport() {
  return useSyncExternalStore(
    subscribeNoop,
    detectWebGLSupport,
    getServerWebGLSupport,
  );
}

export function PortfolioScene() {
  const supported = useWebGLSupport();

  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    getServerMotionPreference,
  );

  if (supported === null) {
    return (
      <div
        className="model-canvas"
        aria-label="Preparing 3D experience"
        aria-busy="true"
      >
        <div className="model-loading" role="status">
          <span className="model-loading-indicator" />
          <span>Preparing 3D experience</span>
        </div>
      </div>
    );
  }

  if (!supported) {
    return <SceneFallback />;
  }

  return (
    <div
      className="model-canvas"
      role="img"
      aria-label="Interactive three-dimensional portfolio model. Drag to rotate."
    >
      <SceneErrorBoundary fallback={<SceneFallback />}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{
            position: [0, 0, 5],
            fov: 42,
          }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
          }}
          frameloop={reducedMotion ? 'demand' : 'always'}
        >
          <Suspense fallback={<SceneLoading />}>
            <ambientLight intensity={1.2} />

            <directionalLight
              position={[3, 5, 4]}
              intensity={2}
            />

            <directionalLight
              position={[-4, 2, -3]}
              intensity={0.8}
            />

            <PortfolioModel reducedMotion={reducedMotion} />

            <OrbitControls
              makeDefault
              enablePan={false}
              enableZoom={false}
              enableRotate={!reducedMotion}
              enableDamping
              dampingFactor={0.06}
              rotateSpeed={0.65}
              minPolarAngle={Math.PI / 2.8}
              maxPolarAngle={Math.PI / 1.65}
            />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
