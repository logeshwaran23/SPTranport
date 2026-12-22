import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Line, Sparkles, Float } from '@react-three/drei';
import * as THREE from 'three';

export interface CattleCorridor {
  id: string;
  label: string;
  routeTitle: string;
  dropLocation: string;
  distance: string;
  duration: string;
  position: [number, number, number];
  accent: string;
}

export const CATTLE_CORRIDORS: CattleCorridor[] = [
  {
    id: 'salem',
    label: 'Salem Market',
    routeTitle: 'Tirupattur → Salem Cattle Market',
    dropLocation: 'Salem Cattle Market',
    distance: '135 km',
    duration: '2.5 – 3 hrs',
    position: [-1.85, 0.12, 1.15],
    accent: '#F2A922',
  },
  {
    id: 'krishnagiri',
    label: 'Krishnagiri Shandy',
    routeTitle: 'Tirupattur → Krishnagiri Cattle Shandy',
    dropLocation: 'Krishnagiri Cattle Shandy',
    distance: '48 km',
    duration: '1 – 1.2 hrs',
    position: [-1.75, 0.12, -1.25],
    accent: '#FBF7F0',
  },
  {
    id: 'local',
    label: 'Local Farm-to-Farm',
    routeTitle: 'Tirupattur → Vaniyambadi / Ambur / Villages',
    dropLocation: 'Local Village / Farm-to-Farm',
    distance: '10 – 40 km',
    duration: '30 – 60 mins',
    position: [1.85, 0.12, -1.05],
    accent: '#F2A922',
  },
  {
    id: 'erode',
    label: 'Erode / Vellore',
    routeTitle: 'Tirupattur → Regional Cattle Markets',
    dropLocation: 'Erode',
    distance: '185 km',
    duration: '3.5 – 4 hrs',
    position: [1.75, 0.12, 1.25],
    accent: '#FBF7F0',
  },
];

interface RouteArc3DProps {
  end: [number, number, number];
  color: string;
  isActive: boolean;
  speed: number;
}

const RouteArc3D: React.FC<RouteArc3DProps> = ({
  end,
  color,
  isActive,
  speed,
}) => {
  const carrierRef = useRef<THREE.Group>(null);

  const { curve, points } = useMemo(() => {
    const startVec = new THREE.Vector3(0, 0.15, 0);
    const endVec = new THREE.Vector3(...end);
    const mid = startVec.clone().add(endVec).multiplyScalar(0.5);
    mid.y += isActive ? 1.15 : 0.85;

    const bezier = new THREE.QuadraticBezierCurve3(startVec, mid, endVec);
    return { curve: bezier, points: bezier.getPoints(44) };
  }, [end, isActive]);

  useFrame(({ clock }) => {
    if (!carrierRef.current) return;
    const t = (clock.getElapsedTime() * speed) % 1;
    const pos = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    carrierRef.current.position.copy(pos);
    carrierRef.current.lookAt(pos.clone().add(tangent));
  });

  return (
    <group>
      <Line
        points={points}
        color={color}
        lineWidth={isActive ? 3.2 : 1.5}
        transparent
        opacity={isActive ? 0.95 : 0.45}
      />
      {/* Stylized 3D Transit Carrier Pod */}
      <group ref={carrierRef}>
        <mesh>
          <boxGeometry args={[0.14, 0.09, 0.22]} />
          <meshStandardMaterial
            color={isActive ? '#F2A922' : '#FBF7F0'}
            emissive={isActive ? '#F2A922' : '#10B981'}
            emissiveIntensity={isActive ? 1.5 : 0.8}
          />
        </mesh>
      </group>
    </group>
  );
};

interface HubBeaconProps {
  position: [number, number, number];
  label: string;
  color: string;
  isHub?: boolean;
  isActive?: boolean;
  onClick?: () => void;
}

const HubBeacon: React.FC<HubBeaconProps> = ({
  position,
  label,
  color,
  isHub = false,
  isActive = false,
  onClick,
}) => {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const s = 1 + Math.sin(clock.getElapsedTime() * (isHub ? 3 : 2.2)) * 0.2;
    ringRef.current.scale.set(s, s, 1);
  });

  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0} floatIntensity={isHub ? 0.2 : 0.12}>
        <mesh
          onClick={(e) => {
            e.stopPropagation();
            onClick?.();
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          <sphereGeometry args={[isHub ? 0.14 : isActive ? 0.11 : 0.085, 24, 24]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={isHub || isActive ? 2.4 : 1.2}
            toneMapped={false}
          />
        </mesh>
      </Float>

      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]}>
        <ringGeometry args={[isHub ? 0.2 : 0.14, isHub ? 0.25 : 0.18, 32]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={isHub || isActive ? 0.85 : 0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      <Html position={[0, isHub ? 0.34 : 0.26, 0]} center distanceFactor={6.5}>
        <button
          type="button"
          onClick={onClick}
          className={`px-2.5 py-1 rounded-full text-[11px] font-body font-semibold whitespace-nowrap border backdrop-blur-md transition-all cursor-pointer ${
            isHub
              ? 'bg-[#F2A922] text-[#0D3B2E] border-[#F2A922] shadow-lg'
              : isActive
              ? 'bg-[#FBF7F0] text-[#0D3B2E] border-[#FBF7F0]'
              : 'bg-[#0D3B2E]/85 text-[#FBF7F0] border-[#FBF7F0]/25 hover:border-[#F2A922]'
          }`}
        >
          {label}
        </button>
      </Html>
    </group>
  );
};

interface SceneContentProps {
  activeCorridor: CattleCorridor;
  onSelectCorridor: (corridor: CattleCorridor) => void;
}

const SceneContent: React.FC<SceneContentProps> = ({
  activeCorridor,
  onSelectCorridor,
}) => {
  const stageRef = useRef<THREE.Group>(null);

  useFrame(({ pointer }) => {
    if (!stageRef.current) return;
    stageRef.current.rotation.x = THREE.MathUtils.lerp(
      stageRef.current.rotation.x,
      pointer.y * 0.08,
      0.04
    );
    stageRef.current.rotation.z = THREE.MathUtils.lerp(
      stageRef.current.rotation.z,
      -pointer.x * 0.08,
      0.04
    );
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 4]} intensity={1.4} color="#FBF7F0" />
      <directionalLight position={[-4, 3, -3]} intensity={1.1} color="#F2A922" />

      <group ref={stageRef} position={[0, -0.35, 0]}>
        {/* Stylized 3D Topographic Platform */}
        <mesh receiveShadow position={[0, -0.08, 0]}>
          <cylinderGeometry args={[2.9, 3.05, 0.16, 48]} />
          <meshStandardMaterial
            color="#092920"
            roughness={0.75}
            metalness={0.25}
          />
        </mesh>

        {/* Outer Golden & Cream Orbital Rings */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
          <ringGeometry args={[2.65, 2.7, 64]} />
          <meshBasicMaterial color="#F2A922" transparent opacity={0.35} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
          <ringGeometry args={[1.45, 1.48, 64]} />
          <meshBasicMaterial color="#FBF7F0" transparent opacity={0.18} />
        </mesh>

        {/* Central Tirupattur Hub */}
        <HubBeacon
          position={[0, 0.16, 0]}
          label="Tirupattur Hub"
          color="#F2A922"
          isHub
        />

        {/* Cattle Corridors */}
        {CATTLE_CORRIDORS.map((corridor, idx) => (
          <React.Fragment key={corridor.id}>
            <RouteArc3D
              end={corridor.position}
              color={corridor.accent}
              isActive={activeCorridor.id === corridor.id}
              speed={0.26 + idx * 0.04}
            />
            <HubBeacon
              position={corridor.position}
              label={corridor.label}
              color={corridor.accent}
              isActive={activeCorridor.id === corridor.id}
              onClick={() => onSelectCorridor(corridor)}
            />
          </React.Fragment>
        ))}

        <Sparkles
          count={32}
          scale={5.2}
          size={2}
          speed={0.3}
          color="#F2A922"
          opacity={0.45}
        />
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.6}
        minPolarAngle={Math.PI * 0.22}
        maxPolarAngle={Math.PI * 0.44}
      />
    </>
  );
};

interface CattleRouteSceneProps {
  activeCorridor: CattleCorridor;
  onSelectCorridor: (corridor: CattleCorridor) => void;
}

export const CattleRouteScene: React.FC<CattleRouteSceneProps> = ({
  activeCorridor,
  onSelectCorridor,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-[380px] sm:h-[440px] rounded-3xl bg-[#092920] border border-[#FBF7F0]/15 flex items-center justify-center p-8 text-center">
        <p className="font-body text-sm text-[#FBF7F0]/80">
          Tirupattur → Salem • Krishnagiri • Local Farm-to-Farm Cattle Transport
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[390px] sm:h-[460px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#092920] to-[#061F18] border border-[#FBF7F0]/15 shadow-2xl">
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D3B2E]/80 border border-[#FBF7F0]/15 text-[11px] font-body font-semibold tracking-wider uppercase text-[#FBF7F0]">
          <span className="h-2 w-2 rounded-full bg-[#F2A922] animate-pulse" />
          3D Cattle Route Hub • Drag to Orbit
        </span>
      </div>

      <Canvas
        camera={{ position: [0, 2.75, 4.4], fov: 42 }}
        dpr={[1, 2]}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', () =>
            setHasError(true)
          );
        }}
      >
        <SceneContent
          activeCorridor={activeCorridor}
          onSelectCorridor={onSelectCorridor}
        />
      </Canvas>

      {/* Bottom Active Corridor Info */}
      <div className="absolute bottom-4 left-4 right-4 z-10 pointer-events-none">
        <div className="rounded-2xl bg-[#0D3B2E]/90 border border-[#FBF7F0]/15 backdrop-blur-md px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-body text-[11px] font-semibold uppercase tracking-wider text-[#F2A922]">
              {activeCorridor.routeTitle}
            </p>
            <p className="font-body text-xs text-[#FBF7F0]/80 mt-0.5">
              Safe, ventilated livestock transport for market sale &amp; farm relocation
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-body font-semibold">
            <span className="px-2.5 py-1 rounded-lg bg-[#FBF7F0]/10 text-[#FBF7F0]">
              {activeCorridor.distance}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#F2A922]/20 text-[#F2A922]">
              {activeCorridor.duration}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

