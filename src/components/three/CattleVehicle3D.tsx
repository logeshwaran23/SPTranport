import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows, RoundedBox, Html } from '@react-three/drei';
import * as THREE from 'three';

export interface CattleCorridor {
  id: string;
  label: string;
  routeTitle: string;
  dropLocation: string;
  distance: string;
  duration: string;
}

export const CATTLE_CORRIDORS: CattleCorridor[] = [
  {
    id: 'salem',
    label: 'Salem Market',
    routeTitle: 'Tirupattur → Salem Cattle Market',
    dropLocation: 'Salem Cattle Market',
    distance: '135 km',
    duration: '2.5 – 3 hrs',
  },
  {
    id: 'krishnagiri',
    label: 'Krishnagiri Shandy',
    routeTitle: 'Tirupattur → Krishnagiri Cattle Shandy',
    dropLocation: 'Krishnagiri Cattle Shandy',
    distance: '48 km',
    duration: '1 – 1.2 hrs',
  },
  {
    id: 'local',
    label: 'Local Farm-to-Farm',
    routeTitle: 'Tirupattur → Vaniyambadi / Ambur / Villages',
    dropLocation: 'Local Village / Farm-to-Farm',
    distance: '10 – 40 km',
    duration: '30 – 60 mins',
  },
  {
    id: 'erode',
    label: 'Erode / Vellore',
    routeTitle: 'Tirupattur → Regional Cattle Markets',
    dropLocation: 'Erode',
    distance: '185 km',
    duration: '3.5 – 4 hrs',
  },
];

/** Stylized 3D Cow standing comfortably inside the pickup cargo bed */
const Cow3D: React.FC<{
  position: [number, number, number];
  coatColor?: string;
  spotColor?: string;
  rotationY?: number;
}> = ({
  position,
  coatColor = '#FBF7F0',
  spotColor = '#2C1E16',
  rotationY = 0,
}) => {
  const headRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!headRef.current) return;
    // Gentle natural breathing / head nod
    headRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 1.6 + position[0]) * 0.06;
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Torso */}
      <RoundedBox args={[0.42, 0.34, 0.72]} radius={0.09} position={[0, 0.42, 0]} castShadow>
        <meshStandardMaterial color={coatColor} roughness={0.65} />
      </RoundedBox>

      {/* Natural Coat Patch */}
      <RoundedBox args={[0.43, 0.18, 0.28]} radius={0.04} position={[0, 0.45, -0.05]}>
        <meshStandardMaterial color={spotColor} roughness={0.7} />
      </RoundedBox>

      {/* 4 Legs */}
      {[
        [-0.13, 0.15, 0.24],
        [0.13, 0.15, 0.24],
        [-0.13, 0.15, -0.24],
        [0.13, 0.15, -0.24],
      ].map((legPos, i) => (
        <mesh key={i} position={legPos as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.042, 0.036, 0.3, 12]} />
          <meshStandardMaterial color={coatColor} roughness={0.7} />
        </mesh>
      ))}

      {/* Neck & Head */}
      <group ref={headRef} position={[0, 0.56, 0.38]}>
        <RoundedBox args={[0.24, 0.24, 0.28]} radius={0.06} position={[0, 0.04, 0.1]} castShadow>
          <meshStandardMaterial color={coatColor} roughness={0.65} />
        </RoundedBox>
        {/* Muzzle */}
        <RoundedBox args={[0.18, 0.12, 0.12]} radius={0.04} position={[0, -0.02, 0.24]}>
          <meshStandardMaterial color="#E5C1B3" roughness={0.7} />
        </RoundedBox>
        {/* Ears */}
        <mesh position={[-0.15, 0.09, 0.05]} rotation={[0, 0, 0.4]}>
          <boxGeometry args={[0.1, 0.04, 0.06]} />
          <meshStandardMaterial color={spotColor} />
        </mesh>
        <mesh position={[0.15, 0.09, 0.05]} rotation={[0, 0, -0.4]}>
          <boxGeometry args={[0.1, 0.04, 0.06]} />
          <meshStandardMaterial color={spotColor} />
        </mesh>
        {/* Horns */}
        <mesh position={[-0.08, 0.19, 0.05]} rotation={[0.2, 0, 0.35]}>
          <coneGeometry args={[0.025, 0.12, 10]} />
          <meshStandardMaterial color="#D6C7B2" roughness={0.4} />
        </mesh>
        <mesh position={[0.08, 0.19, 0.05]} rotation={[0.2, 0, -0.35]}>
          <coneGeometry args={[0.025, 0.12, 10]} />
          <meshStandardMaterial color="#D6C7B2" roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
};

/** 3D Commercial Pickup Truck Carrying Cows */
const CattlePickupTruck: React.FC = () => {
  const truckRef = useRef<THREE.Group>(null);
  const wheelRefs = useRef<Array<THREE.Group | null>>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // Subtle road suspension bounce
    if (truckRef.current) {
      truckRef.current.position.y = Math.sin(t * 5.2) * 0.012;
    }
    // Rotate wheels
    wheelRefs.current.forEach((w) => {
      if (w) w.rotation.x = t * 5.5;
    });
  });

  const wheelPositions: Array<[number, number, number]> = [
    [-0.78, 0.32, 1.15],
    [0.78, 0.32, 1.15],
    [-0.78, 0.32, -1.05],
    [0.78, 0.32, -1.05],
  ];

  return (
    <group ref={truckRef}>
      {/* Chassis Frame */}
      <RoundedBox args={[1.55, 0.18, 3.6]} radius={0.04} position={[0, 0.38, 0.05]} castShadow>
        <meshStandardMaterial color="#17241F" roughness={0.6} metalness={0.4} />
      </RoundedBox>

      {/* Cab Lower Body (Spotless White) */}
      <RoundedBox args={[1.62, 0.62, 1.25]} radius={0.08} position={[0, 0.72, 1.12]} castShadow>
        <meshStandardMaterial color="#FBF7F0" roughness={0.3} metalness={0.1} />
      </RoundedBox>

      {/* Cab Upper Cabin & Windshield */}
      <RoundedBox args={[1.52, 0.56, 0.95]} radius={0.08} position={[0, 1.24, 0.98]} castShadow>
        <meshStandardMaterial color="#FBF7F0" roughness={0.3} metalness={0.1} />
      </RoundedBox>

      {/* Front Windshield Glass */}
      <RoundedBox args={[1.38, 0.42, 0.06]} radius={0.02} position={[0, 1.25, 1.44]} rotation={[-0.14, 0, 0]}>
        <meshStandardMaterial color="#0A221B" roughness={0.1} metalness={0.8} />
      </RoundedBox>

      {/* Side Windows */}
      <mesh position={[-0.765, 1.24, 0.98]}>
        <boxGeometry args={[0.02, 0.38, 0.66]} />
        <meshStandardMaterial color="#0A221B" roughness={0.1} metalness={0.8} />
      </mesh>
      <mesh position={[0.765, 1.24, 0.98]}>
        <boxGeometry args={[0.02, 0.38, 0.66]} />
        <meshStandardMaterial color="#0A221B" roughness={0.1} metalness={0.8} />
      </mesh>

      {/* Chrome Grille */}
      <RoundedBox args={[0.88, 0.26, 0.06]} radius={0.02} position={[0, 0.72, 1.74]}>
        <meshStandardMaterial color="#CBD5E1" roughness={0.2} metalness={0.9} />
      </RoundedBox>

      {/* Marigold Amber Headlights & Fog Lamps */}
      {[-0.58, 0.58].map((x, idx) => (
        <React.Fragment key={idx}>
          <mesh position={[x, 0.74, 1.74]}>
            <boxGeometry args={[0.24, 0.14, 0.05]} />
            <meshStandardMaterial
              color="#F2A922"
              emissive="#F2A922"
              emissiveIntensity={2.2}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[x * 0.9, 0.5, 1.75]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.04, 16]} />
            <meshStandardMaterial
              color="#F2A922"
              emissive="#F2A922"
              emissiveIntensity={2.4}
              toneMapped={false}
            />
          </mesh>
        </React.Fragment>
      ))}

      {/* Cargo Bed Floor (Anti-slip Dark Mat) */}
      <RoundedBox args={[1.66, 0.12, 2.15]} radius={0.03} position={[0, 0.52, -0.68]} castShadow>
        <meshStandardMaterial color="#243830" roughness={0.85} />
      </RoundedBox>

      {/* Cargo Bed Side Panels (White + Harvest Green Stripe) */}
      <RoundedBox args={[0.08, 0.42, 2.15]} radius={0.02} position={[-0.8, 0.76, -0.68]} castShadow>
        <meshStandardMaterial color="#FBF7F0" roughness={0.35} />
      </RoundedBox>
      <RoundedBox args={[0.08, 0.42, 2.15]} radius={0.02} position={[0.8, 0.76, -0.68]} castShadow>
        <meshStandardMaterial color="#FBF7F0" roughness={0.35} />
      </RoundedBox>
      <RoundedBox args={[1.66, 0.42, 0.08]} radius={0.02} position={[0, 0.76, -1.72]} castShadow>
        <meshStandardMaterial color="#FBF7F0" roughness={0.35} />
      </RoundedBox>

      {/* Open-Air Cattle Protective Railings (Emerald Green Steel Frame) */}
      {[-0.8, 0.8].map((x, sideIdx) => (
        <group key={sideIdx}>
          {/* Top & Mid Horizontal Rails */}
          <mesh position={[x, 1.38, -0.68]}>
            <boxGeometry args={[0.045, 0.045, 2.12]} />
            <meshStandardMaterial color="#10B981" roughness={0.4} metalness={0.5} />
          </mesh>
          <mesh position={[x, 1.15, -0.68]}>
            <boxGeometry args={[0.04, 0.04, 2.12]} />
            <meshStandardMaterial color="#10B981" roughness={0.4} metalness={0.5} />
          </mesh>
          {/* Vertical Posts */}
          {[0.32, -0.34, -1.0, -1.68].map((z, pIdx) => (
            <mesh key={pIdx} position={[x, 1.18, z]}>
              <boxGeometry args={[0.045, 0.46, 0.045]} />
              <meshStandardMaterial color="#10B981" roughness={0.4} metalness={0.5} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Front Overhead Protective Canopy Arch */}
      <mesh position={[0, 1.44, 0.32]}>
        <boxGeometry args={[1.64, 0.05, 0.06]} />
        <meshStandardMaterial color="#10B981" roughness={0.4} metalness={0.5} />
      </mesh>

      {/* Two Cows Standing Comfortably in the Cargo Bed */}
      <Cow3D
        position={[-0.34, 0.56, -0.62]}
        coatColor="#FBF7F0"
        spotColor="#3B2618"
        rotationY={0.08}
      />
      <Cow3D
        position={[0.34, 0.56, -0.78]}
        coatColor="#D99B52"
        spotColor="#FBF7F0"
        rotationY={-0.06}
      />

      {/* 4 Rotating Wheels */}
      {wheelPositions.map((pos, idx) => (
        <group
          key={idx}
          ref={(el) => {
            wheelRefs.current[idx] = el;
          }}
          position={pos}
        >
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.31, 0.31, 0.22, 24]} />
            <meshStandardMaterial color="#111827" roughness={0.85} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.17, 0.17, 0.23, 16]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.3} metalness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/** Subtle Moving Road Dashes to convey forward travel */
const MovingRoad: React.FC = () => {
  const dashesRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!dashesRef.current) return;
    dashesRef.current.position.z = -((clock.getElapsedTime() * 2.4) % 2);
  });

  return (
    <group position={[0, -0.01, 0]}>
      {/* Road Strip */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.4, 14]} />
        <meshStandardMaterial color="#092920" roughness={0.9} />
      </mesh>
      {/* Center Marigold Road Dashes */}
      <group ref={dashesRef}>
        {[-4, -2, 0, 2, 4, 6].map((z, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, z]}>
            <planeGeometry args={[0.09, 0.9]} />
            <meshBasicMaterial color="#F2A922" transparent opacity={0.45} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

interface CattleVehicle3DProps {
  activeCorridor: CattleCorridor;
}

export const CattleVehicle3D: React.FC<CattleVehicle3DProps> = ({
  activeCorridor,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-[390px] sm:h-[470px] rounded-3xl bg-[#092920] border border-[#FBF7F0]/15 flex items-center justify-center p-8 text-center">
        <p className="font-body text-sm text-[#FBF7F0]/80">
          SPL Transports — Dedicated Cow &amp; Cattle Pickup Vehicle
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[400px] sm:h-[480px] rounded-3xl overflow-hidden bg-gradient-to-b from-[#0A3126] to-[#061F18] border border-[#FBF7F0]/15 shadow-2xl">
      {/* Top 3D HUD */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D3B2E]/85 border border-[#FBF7F0]/15 text-[11px] font-body font-semibold tracking-wider uppercase text-[#FBF7F0]">
          <span className="h-2 w-2 rounded-full bg-[#F2A922] animate-pulse" />
          Interactive 3D Cow Carrier • Drag to Rotate
        </span>
      </div>

      <Canvas
        shadows
        camera={{ position: [3.2, 1.95, 3.6], fov: 40 }}
        dpr={[1, 2]}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', () =>
            setHasError(true)
          );
        }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight
          position={[5, 7, 4]}
          intensity={1.6}
          color="#FBF7F0"
          castShadow
        />
        <directionalLight position={[-4, 3, -3]} intensity={0.9} color="#F2A922" />

        <MovingRoad />
        <CattlePickupTruck />

        <ContactShadows
          position={[0, 0.01, 0]}
          opacity={0.45}
          scale={8}
          blur={2}
          far={3}
        />

        {/* Subtle 3D Route Sign */}
        <Html position={[0, 2.05, 0]} center distanceFactor={7}>
          <div className="px-3 py-1 rounded-full bg-[#0D3B2E]/90 border border-[#F2A922]/50 text-[#FBF7F0] text-[11px] font-body font-semibold whitespace-nowrap shadow-lg pointer-events-none">
            {activeCorridor.routeTitle}
          </div>
        </Html>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.75}
          minPolarAngle={Math.PI * 0.2}
          maxPolarAngle={Math.PI * 0.45}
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
              Ventilated railings • Anti-slip floor • Safe farm &amp; market transit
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
