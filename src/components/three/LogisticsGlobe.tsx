import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { CORRIDOR_ROUTES, HUB_COORDS, type CorridorRoute } from '../../data/transportData';

/**
 * Maps Tamil Nadu / South India lat/lon coordinates onto a focused spherical patch
 * on the front hemisphere of our stylized logistics globe so all 5 corridors + Tirupattur
 * are clearly spread out, legible, and visually dramatic.
 */
function regionalLatLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  // Center around Tirupattur (12.49, 78.57) and amplify angular spread for visual clarity
  const dLat = (lat - 11.6) * 0.28; // amplified radians-like spread
  const dLon = (lon - 78.5) * 0.28;

  const phi = Math.PI / 2 - dLat; // polar angle from +Y
  const theta = dLon; // azimuthal angle around +Z front

  const x = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.cos(theta);

  return new THREE.Vector3(x, y, z);
}

interface ArcItemProps {
  start: THREE.Vector3;
  end: THREE.Vector3;
  color: string;
  speed: number;
  offset: number;
  isSelected: boolean;
}

const CorridorArc: React.FC<ArcItemProps> = ({
  start,
  end,
  color,
  speed,
  offset,
  isSelected,
}) => {
  const pulseRef = useRef<THREE.Mesh>(null);

  const { curve, points } = useMemo(() => {
    const mid = start.clone().add(end).multiplyScalar(0.5);
    const dist = start.distanceTo(end);
    // Elevate midpoint radially outward for a crisp orbital arc
    mid.normalize().multiplyScalar(2.05 + dist * 0.36);

    const bezier = new THREE.QuadraticBezierCurve3(start, mid, end);
    const pts = bezier.getPoints(48);
    return { curve: bezier, points: pts };
  }, [start, end]);

  useFrame(({ clock }) => {
    if (!pulseRef.current) return;
    const t = (clock.getElapsedTime() * speed + offset) % 1;
    const pos = curve.getPointAt(t);
    pulseRef.current.position.copy(pos);
  });

  return (
    <group>
      <Line
        points={points}
        color={color}
        lineWidth={isSelected ? 3 : 1.75}
        transparent
        opacity={isSelected ? 0.95 : 0.6}
      />
      {/* Moving cargo/transit beacon along the arc */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[isSelected ? 0.055 : 0.04, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2.8}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
};

interface CityNodeProps {
  position: THREE.Vector3;
  label: string;
  color: string;
  isHub?: boolean;
  isSelected?: boolean;
  onSelect?: () => void;
}

const CityNode: React.FC<CityNodeProps> = ({
  position,
  label,
  color,
  isHub = false,
  isSelected = false,
  onSelect,
}) => {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const s = 1 + Math.sin(clock.getElapsedTime() * (isHub ? 3.2 : 2.2)) * 0.25;
    ringRef.current.scale.set(s, s, s);
  });

  // Orient ring tangent to sphere surface
  const quaternion = useMemo(() => {
    const normal = position.clone().normalize();
    return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
  }, [position]);

  return (
    <group position={position}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect?.();
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[isHub ? 0.085 : isSelected ? 0.07 : 0.052, 20, 20]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHub ? 3.2 : 2.2}
          toneMapped={false}
        />
      </mesh>

      {/* Pulsing halo ring */}
      <mesh ref={ringRef} quaternion={quaternion}>
        <ringGeometry args={[isHub ? 0.11 : 0.075, isHub ? 0.145 : 0.1, 32]} />
        <meshBasicMaterial
          color={color}
          side={THREE.DoubleSide}
          transparent
          opacity={isHub ? 0.85 : 0.55}
        />
      </mesh>

      <Html
        position={[0, isHub ? 0.16 : 0.12, 0]}
        center
        distanceFactor={7}
        style={{ pointerEvents: 'none' }}
      >
        <div
          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide whitespace-nowrap border backdrop-blur-md transition-all ${
            isHub
              ? 'bg-emerald-500/25 border-emerald-400/60 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.5)]'
              : isSelected
              ? 'bg-amber-500/25 border-amber-400/60 text-amber-100'
              : 'bg-[#060B0A]/80 border-white/15 text-slate-200'
          }`}
        >
          {label}
        </div>
      </Html>
    </group>
  );
};

interface NetworkSceneProps {
  selectedRouteId: string | null;
  onSelectRoute: (route: CorridorRoute) => void;
}

const NetworkScene: React.FC<NetworkSceneProps> = ({ selectedRouteId, onSelectRoute }) => {
  const groupRef = useRef<THREE.Group>(null);
  const GLOBE_RADIUS = 2.05;

  const hubPos = useMemo(
    () => regionalLatLonToVec3(HUB_COORDS.lat, HUB_COORDS.lon, GLOBE_RADIUS),
    []
  );

  const routeNodes = useMemo(
    () =>
      CORRIDOR_ROUTES.map((route, idx) => ({
        route,
        pos: regionalLatLonToVec3(route.lat, route.lon, GLOBE_RADIUS),
        color: route.accent === 'emerald' ? '#10B981' : '#F59E0B',
        speed: 0.24 + idx * 0.035,
        offset: idx * 0.21,
      })),
    []
  );

  // Subtle pointer-reactive tilt on the whole hub assembly
  useFrame(({ pointer }) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.y * 0.12,
      0.04
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointer.x * 0.18,
      0.04
    );
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      {/* Soft studio rim lighting */}
      <directionalLight position={[5, 4, 4]} intensity={1.6} color="#10B981" />
      <directionalLight position={[-5, -3, 2]} intensity={1.1} color="#F59E0B" />
      <pointLight position={[0, 0, 4.5]} intensity={1.2} color="#ecfdf5" />

      <group ref={groupRef}>
        {/* Core Obsidian Sphere */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS * 0.985, 48, 48]} />
          <meshStandardMaterial
            color="#071310"
            roughness={0.75}
            metalness={0.35}
          />
        </mesh>

        {/* Stylized Geodesic Wireframe Mesh */}
        <mesh>
          <icosahedronGeometry args={[GLOBE_RADIUS, 3]} />
          <meshBasicMaterial
            color="#10B981"
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>

        {/* Outer Atmospheric Rim Halo */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS * 1.07, 48, 48]} />
          <meshBasicMaterial
            color="#10B981"
            transparent
            opacity={0.05}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Orbital Equatorial Ring */}
        <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[GLOBE_RADIUS * 1.18, 0.008, 12, 96]} />
          <meshBasicMaterial color="#F59E0B" transparent opacity={0.28} />
        </mesh>

        {/* Tirupattur Central Hub */}
        <CityNode
          position={hubPos}
          label="Tirupattur Hub"
          color="#10B981"
          isHub
        />

        {/* Corridor Arcs & Destination Beacons */}
        {routeNodes.map(({ route, pos, color, speed, offset }) => (
          <React.Fragment key={route.id}>
            <CorridorArc
              start={hubPos}
              end={pos}
              color={color}
              speed={speed}
              offset={offset}
              isSelected={selectedRouteId === route.id}
            />
            <CityNode
              position={pos}
              label={route.name.split(' ')[0]}
              color={color}
              isSelected={selectedRouteId === route.id}
              onSelect={() => onSelectRoute(route)}
            />
          </React.Fragment>
        ))}

        {/* Floating Transit Sparkles */}
        <Sparkles
          count={45}
          scale={5.4}
          size={1.8}
          speed={0.35}
          color="#10B981"
          opacity={0.5}
        />
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.55}
        minPolarAngle={Math.PI * 0.28}
        maxPolarAngle={Math.PI * 0.72}
      />
    </>
  );
};

interface LogisticsGlobeProps {
  selectedRoute: CorridorRoute | null;
  onSelectRoute: (route: CorridorRoute) => void;
}

export const LogisticsGlobe: React.FC<LogisticsGlobeProps> = ({
  selectedRoute,
  onSelectRoute,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full flex items-center justify-center rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md p-8 text-center">
        <div>
          <p className="text-emerald-400 font-semibold text-sm uppercase tracking-wider mb-2">
            Tirupattur Dispatch Network
          </p>
          <p className="text-slate-300 text-sm">
            Chennai • Bengaluru • Coimbatore • Salem • Madurai
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[380px] sm:h-[440px] lg:h-[520px] rounded-3xl overflow-hidden bg-gradient-to-b from-emerald-950/30 via-[#060B0A]/60 to-[#060B0A]/90 border border-white/10 backdrop-blur-md shadow-[0_0_60px_-15px_rgba(16,185,129,0.28)]">
      {/* Subtle top status HUD */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#060B0A]/75 border border-white/10 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-medium text-slate-200 tracking-wide">
            LIVE CORRIDOR HUB • DRAG TO ROTATE
          </span>
        </div>
        <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#060B0A]/75 border border-white/10 backdrop-blur-md text-[11px] text-amber-300 font-medium">
          5 Active Corridors
        </div>
      </div>

      <Canvas
        camera={{ position: [0, 0.25, 5.4], fov: 42 }}
        dpr={[1, 2]}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', () => setHasError(true));
        }}
      >
        <NetworkScene
          selectedRouteId={selectedRoute?.id ?? null}
          onSelectRoute={onSelectRoute}
        />
      </Canvas>

      {/* Bottom Selected Corridor Readout */}
      <div className="absolute bottom-4 left-4 right-4 z-10 pointer-events-none">
        <div className="rounded-2xl bg-[#060B0A]/80 border border-white/10 backdrop-blur-md px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          {selectedRoute ? (
            <>
              <div>
                <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  {selectedRoute.hub}
                </p>
                <p className="text-xs text-slate-300 mt-0.5">
                  {selectedRoute.primaryCargo}
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-200 font-medium">
                  {selectedRoute.distanceKm} km
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-300 font-medium">
                  {selectedRoute.transitWindow}
                </span>
              </div>
            </>
          ) : (
            <div className="w-full flex items-center justify-between text-xs text-slate-300">
              <span>Click any city beacon to inspect transit corridor</span>
              <span className="text-emerald-400 font-medium">Tirupattur Hub</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

