"use client";

import { useState, useEffect, useRef, useMemo, Suspense, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sky, Stars, Html, useProgress } from "@react-three/drei";
import * as THREE from "three";
import {
  meta,
  experiences,
  projects,
  papers,
  skillCategories,
  achievements,
  education,
} from "@/lib/data";


// ============================================================
// CONSTANTS
// ============================================================

const BUILDING_COUNT = 180;
const GRID_SIZE = 60;
const ROAD_WIDTH = 4;
const BLOCK_SIZE = 12;

// camera path control points (x, y, z) + lookAt targets
const PATH_POINTS = [
  // street level -- looking up through canyon
  { pos: [0, 3, 0], look: [8, 12, -4] },
  // rising -- intersection
  { pos: [6, 10, -5], look: [15, 8, -12] },
  // mid building -- open area
  { pos: [14, 18, -10], look: [25, 15, -20] },
  // rooftop -- wide view
  { pos: [20, 32, -15], look: [10, 25, -30] },
  // above rooftops -- flying
  { pos: [10, 45, -8], look: [0, 30, -20] },
  // panoramic -- high vantage
  { pos: [-5, 55, 5], look: [15, 20, -15] },
];

// section boundaries (scroll progress 0-1)
const SECTIONS = [
  { id: "hero", start: 0, end: 0.15, label: "kalyan" },
  { id: "experience", start: 0.15, end: 0.35, label: "Experience" },
  { id: "projects", start: 0.35, end: 0.55, label: "The Lab" },
  { id: "research", start: 0.55, end: 0.75, label: "Research" },
  { id: "contact", start: 0.75, end: 1.0, label: "Contact" },
];


// ============================================================
// HELPERS
// ============================================================

function getBangaloreTime() {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const ist = new Date(utc + 5.5 * 3600000);
  return {
    hours: ist.getHours(),
    minutes: ist.getMinutes(),
    seconds: ist.getSeconds(),
    formatted: ist.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }),
    dateFormatted: ist.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "short", day: "numeric" }),
  };
}

function getSunPosition(hours, minutes) {
  // sun rises ~6am, peaks at noon, sets ~6pm in Bangalore
  const timeDecimal = hours + minutes / 60;
  const angle = ((timeDecimal - 6) / 12) * Math.PI;
  const elevation = Math.sin(angle);
  const horizontal = Math.cos(angle);
  // scale to sky position
  return [horizontal * 100, elevation * 100, -50];
}

function isNight(hours) {
  return hours < 6 || hours >= 18;
}

function getWeatherDescription(code) {
  const map = {
    0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
    45: "Foggy", 48: "Rime fog", 51: "Light drizzle", 53: "Drizzle",
    55: "Dense drizzle", 61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
    71: "Slight snow", 73: "Moderate snow", 75: "Heavy snow",
    80: "Slight showers", 81: "Moderate showers", 82: "Violent showers",
    95: "Thunderstorm", 96: "Thunderstorm w/ hail", 99: "Severe thunderstorm",
  };
  return map[code] || "Clear sky";
}


// ============================================================
// PROCEDURAL BUILDINGS (InstancedMesh)
// ============================================================

function Buildings({ nightMode, raining }) {
  const meshRef = useRef();
  const windowMeshRef = useRef();

  const { buildings, windowData } = useMemo(() => {
    const bldgs = [];
    const wins = [];
    const occupied = new Set();

    for (let i = 0; i < BUILDING_COUNT; i++) {
      // place on grid, skip roads
      let bx, bz, blockX, blockZ;
      let attempts = 0;
      do {
        blockX = Math.floor((Math.random() - 0.5) * GRID_SIZE / BLOCK_SIZE);
        blockZ = Math.floor((Math.random() - 0.5) * GRID_SIZE / BLOCK_SIZE);
        bx = blockX * BLOCK_SIZE + (Math.random() - 0.5) * (BLOCK_SIZE - ROAD_WIDTH);
        bz = blockZ * BLOCK_SIZE + (Math.random() - 0.5) * (BLOCK_SIZE - ROAD_WIDTH);
        attempts++;
      } while (occupied.has(`${blockX},${blockZ},${Math.round(bx)},${Math.round(bz)}`) && attempts < 20);
      occupied.add(`${blockX},${blockZ},${Math.round(bx)},${Math.round(bz)}`);

      const height = 5 + Math.random() * 45 + (Math.random() > 0.9 ? 30 : 0);
      const width = 2 + Math.random() * 4;
      const depth = 2 + Math.random() * 4;

      bldgs.push({ x: bx, z: bz, height, width, depth });

      // windows on each face
      const windowRows = Math.floor(height / 2.5);
      const windowCols = Math.floor(width / 1.8);
      for (let row = 0; row < windowRows; row++) {
        for (let col = 0; col < windowCols; col++) {
          if (Math.random() > 0.7) continue; // not every slot has a window
          const lit = Math.random() > 0.4;
          // front face
          wins.push({
            x: bx - width / 2 + (col + 0.5) * (width / windowCols),
            y: row * 2.5 + 1.5,
            z: bz + depth / 2 + 0.01,
            lit,
            face: "front",
          });
        }
      }
    }
    return { buildings: bldgs, windowData: wins };
  }, []);

  useEffect(() => {
    if (!meshRef.current) return;
    const dummy = new THREE.Object3D();
    buildings.forEach((b, i) => {
      dummy.position.set(b.x, b.height / 2, b.z);
      dummy.scale.set(b.width, b.height, b.depth);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [buildings]);

  useEffect(() => {
    if (!windowMeshRef.current) return;
    const dummy = new THREE.Object3D();
    windowData.forEach((w, i) => {
      dummy.position.set(w.x, w.y, w.z);
      dummy.scale.set(0.6, 0.8, 0.05);
      dummy.updateMatrix();
      windowMeshRef.current.setMatrixAt(i, dummy.matrix);
    });
    windowMeshRef.current.instanceMatrix.needsUpdate = true;
  }, [windowData]);

  // building color based on time
  const buildingColor = nightMode ? "#0a0a12" : "#4a4a5a";
  const windowColor = nightMode ? "#ffdd66" : "#aaddff";
  const windowOpacity = nightMode ? 0.9 : 0.4;

  return (
    <>
      {/* Building bodies */}
      <instancedMesh ref={meshRef} args={[null, null, buildings.length]} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={buildingColor}
          roughness={raining ? 0.2 : 0.8}
          metalness={raining ? 0.6 : 0.1}
        />
      </instancedMesh>

      {/* Windows */}
      <instancedMesh ref={windowMeshRef} args={[null, null, windowData.length]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          color={windowColor}
          transparent
          opacity={windowOpacity}
          side={THREE.DoubleSide}
        />
      </instancedMesh>
    </>
  );
}


// ============================================================
// GROUND PLANE
// ============================================================

function Ground({ raining, nightMode }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
      <planeGeometry args={[GRID_SIZE * 2, GRID_SIZE * 2]} />
      <meshStandardMaterial
        color={nightMode ? "#111118" : "#2a2a30"}
        roughness={raining ? 0.1 : 0.9}
        metalness={raining ? 0.8 : 0.05}
      />
    </mesh>
  );
}


// ============================================================
// ROAD GRID LINES
// ============================================================

function Roads() {
  const lines = useMemo(() => {
    const pts = [];
    const half = GRID_SIZE;
    for (let i = -5; i <= 5; i++) {
      const pos = i * BLOCK_SIZE;
      // horizontal
      pts.push(new THREE.Vector3(-half, 0.02, pos), new THREE.Vector3(half, 0.02, pos));
      // vertical
      pts.push(new THREE.Vector3(pos, 0.02, -half), new THREE.Vector3(pos, 0.02, half));
    }
    return pts;
  }, []);

  return (
    <group>
      {Array.from({ length: lines.length / 2 }).map((_, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([
                lines[i * 2].x, lines[i * 2].y, lines[i * 2].z,
                lines[i * 2 + 1].x, lines[i * 2 + 1].y, lines[i * 2 + 1].z,
              ])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#222233" />
        </line>
      ))}
    </group>
  );
}


// ============================================================
// RAIN PARTICLES
// ============================================================

function Rain({ count = 500 }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      x: (Math.random() - 0.5) * 40,
      y: Math.random() * 60,
      z: (Math.random() - 0.5) * 40,
      speed: 0.3 + Math.random() * 0.5,
    }));
  }, [count]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    particles.forEach((p, i) => {
      p.y -= p.speed;
      if (p.y < 0) {
        p.y = 50 + Math.random() * 10;
        p.x = state.camera.position.x + (Math.random() - 0.5) * 40;
        p.z = state.camera.position.z + (Math.random() - 0.5) * 40;
      }
      dummy.position.set(p.x, p.y, p.z);
      dummy.scale.set(0.02, 0.4, 0.02);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <cylinderGeometry args={[0.5, 0.5, 1, 4]} />
      <meshBasicMaterial color="#8899bb" transparent opacity={0.3} />
    </instancedMesh>
  );
}


// ============================================================
// FOG OVERLAY (for foggy weather)
// ============================================================

function FogEffect() {
  return <fog attach="fog" args={["#222233", 5, 40]} />;
}


// ============================================================
// MOON
// ============================================================

function Moon({ hours }) {
  const angle = ((hours - 18) / 12) * Math.PI;
  const x = Math.cos(angle) * 80;
  const y = Math.max(10, Math.sin(angle) * 60 + 20);

  return (
    <group position={[x, y, -60]}>
      <mesh>
        <sphereGeometry args={[3, 32, 32]} />
        <meshBasicMaterial color="#eeeedd" />
      </mesh>
      <pointLight color="#aabbdd" intensity={0.3} distance={200} />
    </group>
  );
}


// ============================================================
// NEON SIGN (3D text on buildings)
// ============================================================

function NeonSign({ position, text, color = "#ff4444", rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <Html
        transform
        distanceFactor={8}
        style={{
          color,
          fontSize: "28px",
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 700,
          textShadow: `0 0 10px ${color}, 0 0 30px ${color}, 0 0 60px ${color}`,
          whiteSpace: "nowrap",
          userSelect: "none",
          pointerEvents: "none",
        }}
      >
        {text}
      </Html>
    </group>
  );
}


// ============================================================
// SCREEN-SPACE PORTFOLIO PANELS (overlay, not in 3D)
// ============================================================

const panelBase = {
  position: "fixed",
  background: "rgba(5, 5, 15, 0.85)",
  backdropFilter: "blur(16px)",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  padding: "24px 28px",
  color: "#e0e0e0",
  fontFamily: "'JetBrains Mono', 'SF Mono', monospace",
  fontSize: "12px",
  lineHeight: 1.6,
  maxWidth: "380px",
  zIndex: 50,
  transition: "opacity 0.6s ease, transform 0.6s ease",
  pointerEvents: "auto",
};

function PortfolioPanels({ activeSection }) {
  return (
    <>
      {/* Hero */}
      <div style={{
        ...panelBase,
        bottom: 60,
        left: 60,
        opacity: activeSection === "hero" ? 1 : 0,
        transform: activeSection === "hero" ? "translateY(0)" : "translateY(20px)",
        pointerEvents: activeSection === "hero" ? "auto" : "none",
      }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, margin: 0, color: "#fff" }}>kalyan</h1>
        <div style={{ display: "flex", gap: "12px", marginTop: "8px", fontSize: "13px", color: "#e8a849" }}>
          <span>Software Engineer.</span>
          <span>Researcher.</span>
          <span>Builder.</span>
        </div>
        <p style={{ marginTop: "12px", color: "#888", fontSize: "11px" }}>
          navigating the void between idea and implementation --
          solving existential bugs in the fabric of reality,
          one commit at a time.
        </p>
        <div style={{ marginTop: "12px", fontSize: "10px", color: "#555" }}>
          {meta.location} / {meta.role} @ {meta.company}
        </div>
      </div>

      {/* Experience */}
      <div style={{
        ...panelBase,
        maxWidth: "440px",
        bottom: 60,
        left: 60,
        opacity: activeSection === "experience" ? 1 : 0,
        transform: activeSection === "experience" ? "translateY(0)" : "translateY(20px)",
        pointerEvents: activeSection === "experience" ? "auto" : "none",
      }}>
        <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#fff", margin: 0, marginBottom: "14px" }}>Experience</h2>
        {experiences.slice(0, 3).map((exp, i) => (
          <div key={i} style={{ marginBottom: "12px", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ color: "#fff", fontWeight: 600, fontSize: "12px" }}>{exp.role}</span>
              <span style={{ color: "#555", fontSize: "10px" }}>{exp.period}</span>
            </div>
            <div style={{ color: "#e8a849", fontSize: "11px" }}>{exp.company}</div>
            <ul style={{ margin: "4px 0 0", paddingLeft: "14px", color: "#888", fontSize: "10px" }}>
              {exp.points.slice(0, 2).map((p, j) => <li key={j} style={{ marginBottom: "2px" }}>{p}</li>)}
            </ul>
          </div>
        ))}
      </div>

      {/* Projects */}
      <div style={{
        ...panelBase,
        maxWidth: "500px",
        bottom: 60,
        left: 60,
        opacity: activeSection === "projects" ? 1 : 0,
        transform: activeSection === "projects" ? "translateY(0)" : "translateY(20px)",
        pointerEvents: activeSection === "projects" ? "auto" : "none",
      }}>
        <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#fff", margin: 0, marginBottom: "14px" }}>The Lab</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {projects.slice(0, 4).map((proj, i) => (
            <div key={i} style={{
              padding: "10px 12px",
              background: "rgba(255,255,255,0.03)",
              border: proj.featured ? "1px solid rgba(232,168,73,0.3)" : "1px solid rgba(255,255,255,0.05)",
            }}>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: "12px" }}>{proj.title}</div>
              <div style={{ color: "#777", fontSize: "9px", marginTop: "4px" }}>{proj.desc.slice(0, 60)}...</div>
              <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginTop: "6px" }}>
                {proj.tech.slice(0, 3).map((t, j) => (
                  <span key={j} style={{ fontSize: "8px", color: "#e8a849", padding: "1px 4px", background: "rgba(232,168,73,0.1)" }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Research */}
      <div style={{
        ...panelBase,
        maxWidth: "460px",
        bottom: 60,
        left: 60,
        opacity: activeSection === "research" ? 1 : 0,
        transform: activeSection === "research" ? "translateY(0)" : "translateY(20px)",
        pointerEvents: activeSection === "research" ? "auto" : "none",
      }}>
        <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#fff", margin: 0, marginBottom: "14px" }}>Research</h2>
        {papers.slice(0, 4).map((paper, i) => (
          <div key={i} style={{ marginBottom: "10px", display: "flex", gap: "10px" }}>
            <span style={{ color: "#e8a849", fontWeight: 700, fontSize: "14px", minWidth: "24px" }}>
              {String(paper.id).padStart(2, "0")}
            </span>
            <div>
              <div style={{ color: "#ddd", fontSize: "11px", fontWeight: 500 }}>{paper.title}</div>
              <div style={{ color: "#666", fontSize: "9px", marginTop: "2px" }}>
                {paper.venue} / {paper.year}
                <span style={{
                  marginLeft: "8px",
                  color: paper.status === "Published" ? "#4ade80" : "#e8a849",
                  fontSize: "8px",
                  padding: "1px 4px",
                  background: paper.status === "Published" ? "rgba(74,222,128,0.1)" : "rgba(232,168,73,0.1)",
                }}>{paper.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Contact */}
      <div style={{
        ...panelBase,
        bottom: 60,
        left: 60,
        textAlign: "center",
        opacity: activeSection === "contact" ? 1 : 0,
        transform: activeSection === "contact" ? "translateY(0)" : "translateY(20px)",
        pointerEvents: activeSection === "contact" ? "auto" : "none",
      }}>
        <h2 style={{ fontSize: "22px", fontWeight: 700, color: "#fff", margin: 0 }}>{"Let's build something."}</h2>
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", marginTop: "16px" }}>
          <a href={`mailto:${meta.email}`} style={{ color: "#e8a849", fontSize: "11px", textDecoration: "none", borderBottom: "1px solid rgba(232,168,73,0.3)" }}>email</a>
          <a href={meta.github} target="_blank" rel="noopener" style={{ color: "#e8a849", fontSize: "11px", textDecoration: "none", borderBottom: "1px solid rgba(232,168,73,0.3)" }}>github</a>
          <a href={meta.linkedin} target="_blank" rel="noopener" style={{ color: "#e8a849", fontSize: "11px", textDecoration: "none", borderBottom: "1px solid rgba(232,168,73,0.3)" }}>linkedin</a>
        </div>
        <div style={{ marginTop: "16px", fontSize: "10px", color: "#555" }}>
          {education.degree}<br />{education.school} / {education.year}
        </div>
      </div>
    </>
  );
}


// ============================================================
// CAMERA CONTROLLER (scroll-driven spline)
// ============================================================

function CameraController({ scrollProgress }) {
  const { camera } = useThree();
  const progressRef = useRef(0);

  const { positionCurve, lookAtCurve } = useMemo(() => {
    const posPoints = PATH_POINTS.map(p => new THREE.Vector3(...p.pos));
    const lookPoints = PATH_POINTS.map(p => new THREE.Vector3(...p.look));
    return {
      positionCurve: new THREE.CatmullRomCurve3(posPoints),
      lookAtCurve: new THREE.CatmullRomCurve3(lookPoints),
    };
  }, []);

  useFrame(() => {
    // smooth lerp to target scroll
    progressRef.current += (scrollProgress - progressRef.current) * 0.04;
    const t = Math.max(0, Math.min(1, progressRef.current));

    const pos = positionCurve.getPoint(t);
    const look = lookAtCurve.getPoint(t);

    camera.position.lerp(pos, 0.08);
    const target = new THREE.Vector3();
    target.copy(camera.position).lerp(look, 0.05);

    // smooth lookAt
    const currentDir = new THREE.Vector3();
    camera.getWorldDirection(currentDir);
    const desiredDir = look.clone().sub(camera.position).normalize();
    currentDir.lerp(desiredDir, 0.04);
    camera.lookAt(camera.position.clone().add(currentDir));
  });

  return null;
}


// ============================================================
// WEATHER EFFECTS CONTROLLER
// ============================================================

function WeatherEffects({ weather, simulated }) {
  const activeWeather = simulated || weather;
  if (!activeWeather) return null;

  const code = activeWeather === "clear" ? 0
    : activeWeather === "cloudy" ? 3
    : activeWeather === "rain" ? 63
    : activeWeather === "thunderstorm" ? 95
    : activeWeather === "fog" ? 45
    : (typeof activeWeather === "number" ? activeWeather : 0);

  const isRainy = (code >= 51 && code <= 67) || (code >= 80 && code <= 99);
  const isFoggy = code >= 45 && code <= 48;

  return (
    <>
      {isRainy && <Rain count={600} />}
      {isFoggy && <FogEffect />}
    </>
  );
}


// ============================================================
// MAIN 3D SCENE
// ============================================================

function Scene({ scrollProgress, weather, simulatedWeather }) {
  const time = useMemo(() => getBangaloreTime(), []);
  const night = isNight(time.hours);
  const sunPos = getSunPosition(time.hours, time.minutes);

  const weatherCode = simulatedWeather
    ? (simulatedWeather === "rain" || simulatedWeather === "thunderstorm" ? 63
      : simulatedWeather === "fog" ? 45
      : simulatedWeather === "cloudy" ? 3 : 0)
    : (weather?.current?.weather_code ?? 0);
  const raining = (weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 99);

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={night ? 0.08 : 0.6} color={night ? "#334" : "#fff"} />
      {!night && (
        <directionalLight
          position={sunPos}
          intensity={1.2}
          color={time.hours < 8 || time.hours > 16 ? "#ffaa55" : "#ffffff"}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
      )}
      {night && <Moon hours={time.hours} />}

      {/* Sky */}
      {!night ? (
        <Sky
          distance={450000}
          sunPosition={sunPos}
          inclination={0}
          azimuth={0.25}
          turbidity={raining ? 20 : 2}
          rayleigh={raining ? 0.5 : 1}
          mieCoefficient={raining ? 0.1 : 0.005}
          mieDirectionalG={0.8}
        />
      ) : (
        <>
          <color attach="background" args={["#050508"]} />
          <Stars radius={200} depth={60} count={4000} factor={4} saturation={0} fade speed={0.3} />
        </>
      )}

      {/* Fog for atmosphere */}
      <fog attach="fog" args={[night ? "#050508" : (raining ? "#555566" : "#8899aa"), 15, 100]} />

      {/* City */}
      <Buildings nightMode={night} raining={raining} />
      <Ground raining={raining} nightMode={night} />
      <Roads />

      {/* Neon signs on buildings */}
      <NeonSign position={[2, 7, -1.5]} text="KALYAN" color="#ff4444" />
      <NeonSign position={[10, 14, -6]} text="GUIDEWIRE" color="#4488ff" rotation={[0, -0.3, 0]} />
      <NeonSign position={[18, 20, -14]} text="THE LAB" color="#e8a849" rotation={[0, 0.2, 0]} />
      <NeonSign position={[8, 28, -18]} text="RESEARCH" color="#4ade80" rotation={[0, -0.1, 0]} />
      <NeonSign position={[-3, 40, 0]} text="CONNECT" color="#ff4444" />

      {/* Weather effects */}
      <WeatherEffects weather={weather} simulated={simulatedWeather} />

      {/* Camera */}
      <CameraController scrollProgress={scrollProgress} />
    </>
  );
}


// ============================================================
// SCROLL DRIVER (converts window scroll to 0-1 progress)
// ============================================================

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      setProgress(window.scrollY / scrollHeight);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return progress;
}


// ============================================================
// HUD OVERLAY
// ============================================================

function HUD({ weather, loading, simulatedWeather, setSimulatedWeather }) {
  const [time, setTime] = useState(getBangaloreTime());

  useEffect(() => {
    const id = setInterval(() => setTime(getBangaloreTime()), 1000);
    return () => clearInterval(id);
  }, []);

  const weatherCode = simulatedWeather
    ? (simulatedWeather === "rain" ? 63 : simulatedWeather === "thunderstorm" ? 95
      : simulatedWeather === "fog" ? 45 : simulatedWeather === "cloudy" ? 3 : 0)
    : (weather?.current?.weather_code ?? 0);

  const temp = weather?.current?.temperature_2m ?? "--";
  const humidity = weather?.current?.relative_humidity_2m ?? "--";
  const wind = weather?.current?.wind_speed_10m ?? "--";

  const weatherOptions = ["auto", "clear", "cloudy", "rain", "thunderstorm", "fog"];

  return (
    <div style={styles.hud}>
      <div style={styles.hudCity}>BANGALORE, IN</div>
      <div style={styles.hudTime}>{time.formatted} IST</div>
      <div style={styles.hudDate}>{time.dateFormatted}</div>

      {!loading && (
        <>
          <div style={styles.hudDivider} />
          <div style={styles.hudTemp}>{temp}°C</div>
          <div style={styles.hudCondition}>
            {simulatedWeather ? `[SIM] ${simulatedWeather}` : getWeatherDescription(weatherCode)}
          </div>
          <div style={styles.hudDivider} />
          <div style={styles.hudRow}><span style={styles.hudLabel}>wind</span><span style={styles.hudVal}>{wind} km/h</span></div>
          <div style={styles.hudRow}><span style={styles.hudLabel}>humidity</span><span style={styles.hudVal}>{humidity}%</span></div>
        </>
      )}

      <div style={styles.hudDivider} />
      <div style={{ fontSize: "9px", color: "#555", marginBottom: "6px", letterSpacing: "0.1em" }}>SIMULATE WEATHER</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
        {weatherOptions.map((opt) => (
          <button
            key={opt}
            onClick={() => setSimulatedWeather(opt === "auto" ? null : opt)}
            style={{
              ...styles.weatherBtn,
              background: (simulatedWeather === opt || (opt === "auto" && !simulatedWeather))
                ? "rgba(232,168,73,0.2)" : "rgba(255,255,255,0.03)",
              color: (simulatedWeather === opt || (opt === "auto" && !simulatedWeather))
                ? "#e8a849" : "#666",
              borderColor: (simulatedWeather === opt || (opt === "auto" && !simulatedWeather))
                ? "rgba(232,168,73,0.3)" : "rgba(255,255,255,0.06)",
            }}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}


// ============================================================
// SCROLL INDICATOR
// ============================================================

function ScrollIndicator({ progress }) {
  const sectionIdx = SECTIONS.findIndex(s => progress >= s.start && progress < s.end);
  const current = SECTIONS[Math.max(0, sectionIdx)];

  return (
    <div style={styles.scrollIndicator}>
      <div style={styles.scrollLabel}>{current.label}</div>
      <div style={styles.scrollTrack}>
        <div style={{ ...styles.scrollThumb, height: `${progress * 100}%` }} />
      </div>
      <div style={{ fontSize: "9px", color: "#444", marginTop: "4px" }}>scroll</div>
    </div>
  );
}


// ============================================================
// STYLES
// ============================================================

const styles = {
  container: {
    width: "100vw",
    background: "#000",
    position: "relative",
    fontFamily: "'JetBrains Mono', 'SF Mono', monospace",
  },
  canvasWrapper: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    zIndex: 1,
  },
  scrollSpacer: {
    height: "500vh",
    position: "relative",
    zIndex: 0,
    pointerEvents: "none",
  },
  hud: {
    position: "fixed",
    top: 20,
    right: 20,
    background: "rgba(5, 5, 15, 0.85)",
    border: "1px solid rgba(255, 255, 255, 0.06)",
    padding: "16px 20px",
    color: "#e0e0e0",
    fontSize: 12,
    minWidth: 190,
    backdropFilter: "blur(12px)",
    zIndex: 100,
    fontFamily: "'JetBrains Mono', monospace",
  },
  hudCity: {
    fontSize: 10,
    letterSpacing: "0.15em",
    color: "#ff4444",
    fontWeight: 600,
    marginBottom: 2,
  },
  hudTime: {
    fontSize: 20,
    fontWeight: 700,
    color: "#fff",
    fontVariantNumeric: "tabular-nums",
  },
  hudDate: {
    fontSize: 10,
    color: "#666",
    marginBottom: 4,
  },
  hudDivider: {
    height: 1,
    background: "rgba(255,255,255,0.06)",
    margin: "8px 0",
  },
  hudTemp: {
    fontSize: 28,
    fontWeight: 700,
    color: "#fff",
    lineHeight: 1,
  },
  hudCondition: {
    fontSize: 11,
    color: "#888",
    marginTop: 2,
  },
  hudRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "2px 0",
  },
  hudLabel: {
    color: "#555",
    fontSize: 10,
  },
  hudVal: {
    color: "#aaa",
    fontSize: 11,
    fontVariantNumeric: "tabular-nums",
  },
  weatherBtn: {
    padding: "3px 8px",
    fontSize: "9px",
    border: "1px solid",
    cursor: "pointer",
    fontFamily: "'JetBrains Mono', monospace",
    letterSpacing: "0.05em",
    transition: "all 0.15s",
  },
  scrollIndicator: {
    position: "fixed",
    left: 20,
    top: "50%",
    transform: "translateY(-50%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    zIndex: 100,
    fontFamily: "'JetBrains Mono', monospace",
  },
  scrollLabel: {
    fontSize: 10,
    color: "#888",
    writingMode: "vertical-rl",
    textOrientation: "mixed",
    letterSpacing: "0.1em",
    marginBottom: 8,
  },
  scrollTrack: {
    width: 2,
    height: 80,
    background: "rgba(255,255,255,0.06)",
    position: "relative",
  },
  scrollThumb: {
    width: "100%",
    background: "#e8a849",
    position: "absolute",
    top: 0,
    transition: "height 0.1s",
  },
  backLink: {
    position: "fixed",
    bottom: 20,
    left: 20,
    color: "#ff4444",
    fontSize: 11,
    textDecoration: "none",
    borderBottom: "1px solid rgba(255,68,68,0.3)",
    zIndex: 100,
    fontFamily: "'JetBrains Mono', monospace",
  },
};


// ============================================================
// MAIN EXPORT
// ============================================================

export default function BangaloreCityScene() {
  const scrollProgress = useScrollProgress();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [simulatedWeather, setSimulatedWeather] = useState(null);

  const activeSection = useMemo(() => {
    for (const s of SECTIONS) {
      if (scrollProgress >= s.start && scrollProgress < s.end) return s.id;
    }
    return "contact";
  }, [scrollProgress]);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const res = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=12.9716&longitude=77.5946&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia/Kolkata"
        );
        const data = await res.json();
        setWeather(data);
      } catch (err) {
        console.error("Weather fetch failed:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchWeather();
    const id = setInterval(fetchWeather, 30 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.canvasWrapper}>
        <Canvas
          camera={{ position: [0, 3, 0], fov: 60, near: 0.1, far: 500 }}
          shadows
          dpr={[1, 1.5]}
          gl={{ antialias: true }}
        >
          <Suspense fallback={null}>
            <Scene
              scrollProgress={scrollProgress}
              weather={weather}
              simulatedWeather={simulatedWeather}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Scroll spacer creates scrollable height */}
      <div style={styles.scrollSpacer} />

      {/* HUD overlays */}
      <HUD
        weather={weather}
        loading={loading}
        simulatedWeather={simulatedWeather}
        setSimulatedWeather={setSimulatedWeather}
      />
      <ScrollIndicator progress={scrollProgress} />
      <PortfolioPanels activeSection={activeSection} />
      <a href="/" style={styles.backLink}>back to portfolio</a>
    </div>
  );
}
