import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import { useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { PEOPLE, seat, viewFor, type ZoneId } from "@/lib/studio";

const MINT = "#4ff0b8";
const TURQ = "#2fd0e0";
const CARBON = "#1b2633";

type Pick = (id: ZoneId) => void;

function Rig({ path, focus }: { path: string; focus: ZoneId | null }) {
  const target = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const goal = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera, pointer }, d) => {
    const v = viewFor(path, focus);
    const dt = Math.min(d, 0.05);
    const k = 1 - Math.exp(-2.4 * dt);
    const sway = focus ? 0.25 : 0.7;
    target.set(v.pos[0] + pointer.x * sway, v.pos[1] + pointer.y * sway * 0.6, v.pos[2]);
    camera.position.lerp(target, k);
    look.lerp(goal.set(...v.look), k);
    camera.lookAt(look);
  });
  return null;
}

function Clickable({ id, onPick, children }: { id: ZoneId; onPick: Pick; children: ReactNode }) {
  return (
    <group
      onClick={(e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onPick(id); }}
      onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { document.body.style.cursor = ""; }}
    >
      {children}
    </group>
  );
}

function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ---------- People ---------- */
function Person({ i, speaking }: { i: number; speaking: React.MutableRefObject<number> }) {
  const p = PEOPLE[i]!;
  const [x, , z] = seat(i);
  const head = useRef<THREE.Group>(null);
  const mouth = useRef<THREE.Mesh>(null);
  const armL = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + i * 1.3;
    const talk = speaking.current === i;
    if (head.current) {
      head.current.rotation.x = talk ? Math.sin(t * 6) * 0.06 : Math.sin(t * 0.8) * 0.03;
      head.current.rotation.y = Math.sin(t * 0.5) * 0.15;
    }
    if (mouth.current) mouth.current.scale.y = talk ? 0.4 + Math.abs(Math.sin(t * 14)) * 1.6 : 0.4;
    if (armL.current) armL.current.rotation.x = -1.1 + (talk ? Math.sin(t * 3) * 0.25 : 0);
  });
  const skin = <meshStandardMaterial color={p.skin} roughness={0.7} />;
  return (
    <group position={[x, 0, z]} rotation-y={Math.PI / 2 - p.angle}>
      {/* chair */}
      <RoundedBox args={[0.8, 0.12, 0.8]} radius={0.05} position={[0, 0.6, 0.1]}><meshStandardMaterial color="#26394a" roughness={0.8} /></RoundedBox>
      <RoundedBox args={[0.8, 0.9, 0.12]} radius={0.05} position={[0, 1.05, 0.48]}><meshStandardMaterial color="#1f5a5c" roughness={0.8} /></RoundedBox>
      <mesh position={[0, 0.3, 0.1]}><cylinderGeometry args={[0.05, 0.05, 0.6]} /><meshStandardMaterial color="#10161e" /></mesh>
      {/* legs */}
      {[-0.13, 0.13].map((lx) => (
        <group key={lx}>
          <mesh position={[lx, 0.72, -0.12]} rotation-x={Math.PI / 2}><capsuleGeometry args={[0.09, 0.35, 4, 8]} /><meshStandardMaterial color="#2a3442" /></mesh>
          <mesh position={[lx, 0.38, -0.35]}><capsuleGeometry args={[0.08, 0.5, 4, 8]} /><meshStandardMaterial color="#2a3442" /></mesh>
        </group>
      ))}
      {/* torso */}
      <mesh position={[0, 1.08, 0.1]}><capsuleGeometry args={[0.24, 0.42, 6, 12]} /><meshStandardMaterial color={p.shirt} roughness={0.75} /></mesh>
      {/* arms */}
      <mesh ref={armL} position={[-0.3, 1.12, -0.05]} rotation-x={-1.1}><capsuleGeometry args={[0.07, 0.4, 4, 8]} /><meshStandardMaterial color={p.shirt} roughness={0.75} /></mesh>
      <mesh position={[0.3, 1.12, -0.05]} rotation-x={-1.2}><capsuleGeometry args={[0.07, 0.4, 4, 8]} /><meshStandardMaterial color={p.shirt} roughness={0.75} /></mesh>
      {/* head */}
      <group ref={head} position={[0, 1.6, 0.08]}>
        <mesh position={[0, -0.1, 0]}><cylinderGeometry args={[0.07, 0.08, 0.14]} />{skin}</mesh>
        <mesh position={[0, 0.12, 0]}><sphereGeometry args={[0.2, 20, 20]} />{skin}</mesh>
        <mesh position={[0, 0.17, 0.03]} rotation-x={-0.35}><sphereGeometry args={[0.212, 20, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={p.hair} roughness={0.9} /></mesh>
        {i % 2 === 0 && <mesh position={[0, 0.02, 0.14]}><capsuleGeometry args={[0.13, 0.25, 4, 10]} /><meshStandardMaterial color={p.hair} roughness={0.9} /></mesh>}
        {[-0.07, 0.07].map((ex) => <mesh key={ex} position={[ex, 0.15, -0.18]}><sphereGeometry args={[0.025, 8, 8]} /><meshBasicMaterial color="#0d1218" /></mesh>)}
        <mesh ref={mouth} position={[0, 0.04, -0.19]}><boxGeometry args={[0.08, 0.02, 0.01]} /><meshBasicMaterial color="#5a1f24" /></mesh>
        {/* headphones */}
        <mesh position={[0, 0.14, 0]} rotation-z={Math.PI / 2} rotation-y={Math.PI / 2}><torusGeometry args={[0.23, 0.02, 8, 24, Math.PI]} /><meshStandardMaterial color="#10161e" /></mesh>
        {[-0.22, 0.22].map((hx) => <mesh key={hx} position={[hx, 0.1, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.07, 0.07, 0.06, 16]} /><meshStandardMaterial color={TURQ} emissive={TURQ} emissiveIntensity={0.25} /></mesh>)}
      </group>
    </group>
  );
}

function Mic({ i }: { i: number }) {
  const a = PEOPLE[i]!.angle;
  return (
    <group position={[Math.cos(a) * 1.45, 1.04, Math.sin(a) * 1.45]}>
      <mesh position={[0, 0.25, 0]}><cylinderGeometry args={[0.02, 0.02, 0.5]} /><meshStandardMaterial color="#8899aa" metalness={0.8} roughness={0.3} /></mesh>
      <mesh position={[0, 0.6, 0]}><capsuleGeometry args={[0.07, 0.15, 6, 12]} /><meshStandardMaterial color="#222c38" metalness={0.6} roughness={0.4} /></mesh>
      <mesh position={[0, 0.6, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[0.1, 0.012, 8, 24]} /><meshStandardMaterial color={MINT} emissive={MINT} emissiveIntensity={0.6} /></mesh>
    </group>
  );
}

function Mixer() {
  const faders = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    faders.current?.children.forEach((c, i) => { c.position.z = Math.sin(clock.elapsedTime * 1.5 + i) * 0.12; });
  });
  return (
    <group position={[0, 1.06, 0]}>
      <RoundedBox args={[1.1, 0.08, 0.6]} radius={0.02}><meshStandardMaterial color="#10161e" roughness={0.5} /></RoundedBox>
      <group ref={faders}>
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh key={i} position={[-0.42 + i * 0.12, 0.07, 0]}><boxGeometry args={[0.05, 0.05, 0.08]} /><meshStandardMaterial color={i % 2 ? MINT : TURQ} emissive={i % 2 ? MINT : TURQ} emissiveIntensity={0.5} /></mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------- Corners ---------- */
function Turntable({ onPick }: { onPick: Pick }) {
  const disc = useRef<THREE.Group>(null);
  const label = useMemo(() => canvasTex(128, 128, (g) => {
    g.fillStyle = "#4ff0b8"; g.beginPath(); g.arc(64, 64, 64, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#141c26"; g.font = "bold 22px sans-serif"; g.textAlign = "center"; g.fillText("WEIUTSO", 64, 72);
  }), []);
  useFrame((_, d) => { if (disc.current) disc.current.rotation.y += Math.min(d, 0.05) * 3.5; });
  return (
    <Clickable id="tocadiscos" onPick={onPick}>
      <group position={[-5.6, 0, -5.6]} rotation-y={Math.PI / 4}>
        <RoundedBox args={[1.6, 0.9, 0.9]} radius={0.04} position={[0, 0.45, 0]}><meshStandardMaterial color="#5a3e2b" roughness={0.6} /></RoundedBox>
        {[-0.4, 0, 0.4].map((x) => <mesh key={x} position={[x, 0.45, 0.455]}><planeGeometry args={[0.3, 0.7]} /><meshStandardMaterial color={x === 0 ? "#e85d75" : "#f2c14e"} /></mesh>)}
        <RoundedBox args={[1, 0.12, 0.8]} radius={0.02} position={[0, 0.96, 0]}><meshStandardMaterial color="#1a1f27" metalness={0.3} roughness={0.4} /></RoundedBox>
        <group ref={disc} position={[-0.1, 1.035, 0]}>
          <mesh><cylinderGeometry args={[0.32, 0.32, 0.015, 48]} /><meshStandardMaterial color="#0a0a0c" roughness={0.25} metalness={0.4} /></mesh>
          <mesh position={[0, 0.009, 0]} rotation-x={-Math.PI / 2}><circleGeometry args={[0.1, 32]} /><meshBasicMaterial map={label} /></mesh>
        </group>
        <mesh position={[0.35, 1.07, -0.2]} rotation-y={0.5} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.012, 0.012, 0.45]} /><meshStandardMaterial color="#c9d3dc" metalness={0.9} roughness={0.2} /></mesh>
        <pointLight position={[0, 1.8, 0.4]} intensity={4} color="#f2c14e" distance={4} />
      </group>
    </Clickable>
  );
}

function Portrait({ onPick }: { onPick: Pick }) {
  const tex = useMemo(() => canvasTex(512, 640, (g) => {
    const grd = g.createLinearGradient(0, 0, 0, 640); grd.addColorStop(0, "#2a3b4c"); grd.addColorStop(1, "#141c26");
    g.fillStyle = grd; g.fillRect(0, 0, 512, 640);
    g.fillStyle = "#c79a74"; g.beginPath(); g.ellipse(256, 230, 95, 120, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#3b2a20"; g.beginPath(); g.ellipse(256, 150, 100, 60, 0, Math.PI, 0); g.fill();
    g.fillStyle = "#3b2a20"; g.fillRect(200, 268, 112, 14);
    g.fillStyle = "#0d1218"; g.beginPath(); g.arc(222, 220, 8, 0, 7); g.arc(290, 220, 8, 0, 7); g.fill();
    g.fillStyle = "#1b2633"; g.beginPath(); g.moveTo(80, 640); g.quadraticCurveTo(256, 330, 432, 640); g.fill();
    g.fillStyle = "#f2f2f2"; g.beginPath(); g.moveTo(226, 360); g.lineTo(256, 450); g.lineTo(286, 360); g.fill();
    g.fillStyle = "rgba(20,28,38,0.85)"; g.fillRect(0, 540, 512, 100);
    g.fillStyle = "#4ff0b8"; g.font = "bold 36px sans-serif"; g.textAlign = "center"; g.fillText("GUGLIELMO MARCONI", 256, 585);
    g.fillStyle = "#cfd8e0"; g.font = "22px sans-serif"; g.fillText("1874 – 1937 · Padre de la radio", 256, 620);
  }), []);
  return (
    <Clickable id="cuadro" onPick={onPick}>
      <group position={[-6.92, 2.7, -1.6]} rotation-y={Math.PI / 2}>
        <mesh position={[0, 0, -0.02]}><boxGeometry args={[1.75, 2.15, 0.06]} /><meshStandardMaterial color="#b8893e" metalness={0.7} roughness={0.35} /></mesh>
        <mesh position={[0, 0, 0.015]}><planeGeometry args={[1.5, 1.88]} /><meshStandardMaterial map={tex} roughness={0.8} /></mesh>
        <spotLight position={[0, 1.4, 1]} angle={0.6} intensity={10} distance={4} color="#ffe2b8" />
      </group>
    </Clickable>
  );
}

function drawCaster(g: CanvasRenderingContext2D, cx: number, skin: string, shirt: string, hair: string, open: number) {
  g.fillStyle = shirt; g.beginPath(); g.ellipse(cx, 470, 120, 120, 0, Math.PI, 0); g.fill();
  g.fillStyle = skin; g.beginPath(); g.arc(cx, 260, 80, 0, 7); g.fill();
  g.fillStyle = hair; g.beginPath(); g.arc(cx, 240, 84, Math.PI, 0); g.fill();
  g.fillStyle = "#0d1218"; g.beginPath(); g.arc(cx - 28, 260, 7, 0, 7); g.arc(cx + 28, 260, 7, 0, 7); g.fill();
  g.fillStyle = "#5a1f24"; g.beginPath(); g.ellipse(cx, 300, 18, 3 + open * 12, 0, 0, 7); g.fill();
  g.fillStyle = "#222c38"; g.fillRect(cx - 12, 330, 24, 70); g.beginPath(); g.ellipse(cx, 330, 20, 30, 0, 0, 7); g.fill();
}

function SocialScreen({ onPick }: { onPick: Pick }) {
  const { tex, draw } = useMemo(() => {
    const c = document.createElement("canvas"); c.width = 1024; c.height = 512;
    const g = c.getContext("2d")!;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const draw = (time: number) => {
      g.fillStyle = "#0f1620"; g.fillRect(0, 0, 1024, 512);
      [["#1c2a38", 0], ["#14202c", 512]].forEach(([col, x]) => { g.fillStyle = col as string; g.fillRect(x as number, 0, 512, 512); });
      const a = (Math.floor(time / 2.5) % 2) === 0;
      drawCaster(g, 256, "#c98b62", "#2fd0e0", "#2a1a12", a ? Math.abs(Math.sin(time * 12)) : 0);
      drawCaster(g, 768, "#8d5a3b", "#4ff0b8", "#111", a ? 0 : Math.abs(Math.sin(time * 12)));
      g.fillStyle = "#ff3040"; g.fillRect(24, 24, 120, 40); g.fillStyle = "#fff"; g.font = "bold 24px sans-serif"; g.fillText("● EN VIVO", 34, 52);
      g.fillStyle = "#d6297b"; g.fillRect(24, 440, 150, 46); g.fillStyle = "#fff"; g.fillText("Instagram", 46, 472);
      g.fillStyle = "#000"; g.fillRect(536, 440, 150, 46); g.fillStyle = "#25f4ee"; g.fillText("TikTok", 566, 472);
      g.fillStyle = "#4ff0b8"; g.font = "bold 22px sans-serif"; g.fillText("IU CONNECTION", 820, 52);
      t.needsUpdate = true;
    };
    draw(0);
    return { tex: t, draw };
  }, []);
  const last = useRef(0);
  useFrame(({ clock }) => {
    if (clock.elapsedTime - last.current > 0.08) { last.current = clock.elapsedTime; draw(clock.elapsedTime); }
  });
  return (
    <Clickable id="redes" onPick={onPick}>
      <group position={[6.92, 2.6, -1.6]} rotation-y={-Math.PI / 2}>
        <RoundedBox args={[3.3, 1.75, 0.08]} radius={0.04}><meshStandardMaterial color="#0a0e13" metalness={0.5} roughness={0.3} /></RoundedBox>
        <mesh position={[0, 0, 0.045]}><planeGeometry args={[3.1, 1.55]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
      </group>
    </Clickable>
  );
}

function Waves() {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    g.current?.children.forEach((c, i) => {
      const t = (clock.elapsedTime * 0.4 + i / 5) % 1;
      c.scale.setScalar(0.5 + t * 4);
      ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.4;
    });
  });
  return (
    <group ref={g} position={[0, 3.6, 0]} rotation-x={-Math.PI / 2}>
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={i}><torusGeometry args={[1, 0.012, 8, 64]} /><meshBasicMaterial color={i % 2 ? MINT : TURQ} transparent /></mesh>
      ))}
    </group>
  );
}

function Room({ onPick }: { onPick: Pick }) {
  const floorTex = useMemo(() => {
    const t = canvasTex(256, 256, (g) => {
      g.fillStyle = "#3a2e26"; g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#41342b" : "#362a22"; g.fillRect(0, i * 32, 256, 30); }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4);
    return t;
  }, []);
  const wallTex = useMemo(() => {
    const t = canvasTex(256, 256, (g) => {
      g.fillStyle = "#1e2a37"; g.fillRect(0, 0, 256, 256);
      g.strokeStyle = "rgba(255,255,255,0.04)"; for (let i = 0; i < 256; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 2);
    return t;
  }, []);
  const wall = <meshStandardMaterial map={wallTex} color="#c8d4e0" roughness={1} />;
  const signTex = useMemo(() => canvasTex(512, 128, (g) => {
    g.fillStyle = "#141c26"; g.fillRect(0, 0, 512, 128);
    g.fillStyle = "#4ff0b8"; g.font = "bold 64px sans-serif"; g.textAlign = "center"; g.fillText("ON AIR", 256, 88);
  }), []);
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2}><planeGeometry args={[14, 14]} /><meshStandardMaterial map={floorTex} roughness={0.7} /></mesh>
      {/* rug */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 0]}><circleGeometry args={[3.4, 48]} /><meshStandardMaterial color="#1f5a5c" roughness={1} /></mesh>
      {/* walls: back, left, right, front (front/right are culled from outside views) */}
      <mesh position={[0, 2.75, -7]}><planeGeometry args={[14, 5.5]} />{wall}</mesh>
      <mesh position={[-7, 2.75, 0]} rotation-y={Math.PI / 2}><planeGeometry args={[14, 5.5]} />{wall}</mesh>
      <mesh position={[7, 2.75, 0]} rotation-y={-Math.PI / 2}><planeGeometry args={[14, 5.5]} />{wall}</mesh>
      <mesh position={[0, 2.75, 7]} rotation-y={Math.PI}><planeGeometry args={[14, 5.5]} />{wall}</mesh>
      {/* baseboards */}
      <mesh position={[0, 0.08, -6.97]}><boxGeometry args={[14, 0.16, 0.04]} /><meshStandardMaterial color={MINT} emissive={MINT} emissiveIntensity={0.3} /></mesh>
      <mesh position={[-6.97, 0.08, 0]}><boxGeometry args={[0.04, 0.16, 14]} /><meshStandardMaterial color={MINT} emissive={MINT} emissiveIntensity={0.3} /></mesh>
      {/* acoustic panels */}
      {Array.from({ length: 12 }).map((_, i) => (
        <RoundedBox key={i} args={[0.9, 0.9, 0.12]} radius={0.06} position={[-3.6 + (i % 6) * 1.05, 2 + Math.floor(i / 6) * 1.05, -6.9]}>
          <meshStandardMaterial color={i % 3 === 0 ? "#1f6e6a" : "#24313f"} roughness={0.95} />
        </RoundedBox>
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <RoundedBox key={i} args={[0.12, 0.9, 0.9]} radius={0.06} position={[-6.9, 2 + Math.floor(i / 3) * 1.05, 2 + (i % 3) * 1.05]}>
          <meshStandardMaterial color={i % 2 ? "#1f6e6a" : "#24313f"} roughness={0.95} />
        </RoundedBox>
      ))}
      <mesh position={[4.6, 3.3, -6.92]}><planeGeometry args={[2, 0.5]} /><meshBasicMaterial map={signTex} toneMapped={false} /></mesh>
      {/* plant */}
      <group position={[5.8, 0, -5.8]}>
        <mesh position={[0, 0.35, 0]}><cylinderGeometry args={[0.35, 0.28, 0.7, 20]} /><meshStandardMaterial color="#d8d2c4" /></mesh>
        {Array.from({ length: 7 }).map((_, i) => <mesh key={i} position={[Math.cos(i) * 0.2, 1 + (i % 3) * 0.25, Math.sin(i) * 0.2]}><sphereGeometry args={[0.3, 10, 10]} /><meshStandardMaterial color={i % 2 ? "#2f7a4a" : "#3d9459"} roughness={0.9} /></mesh>)}
      </group>
      {/* pendant lamps */}
      {[[-1, -1], [1, 1], [1, -1]].map(([x, z], i) => (
        <group key={i} position={[x!, 3.6, z!]}>
          <mesh position={[0, 0.9, 0]}><cylinderGeometry args={[0.008, 0.008, 1.8]} /><meshBasicMaterial color="#555" /></mesh>
          <mesh><coneGeometry args={[0.25, 0.3, 20, 1, true]} /><meshStandardMaterial color="#10161e" side={THREE.DoubleSide} /></mesh>
          <mesh position={[0, -0.1, 0]}><sphereGeometry args={[0.08, 12, 12]} /><meshBasicMaterial color="#fff3d6" /></mesh>
        </group>
      ))}
      {/* table */}
      <Clickable id="mesa" onPick={onPick}>
        <mesh position={[0, 1, 0]}><cylinderGeometry args={[1.8, 1.8, 0.08, 48]} /><meshStandardMaterial color="#6b4a32" roughness={0.5} /></mesh>
        <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.15, 0.3, 1, 16]} /><meshStandardMaterial color="#10161e" /></mesh>
        <Mixer />
      </Clickable>
      <Turntable onPick={onPick} />
      <Portrait onPick={onPick} />
      <SocialScreen onPick={onPick} />
    </group>
  );
}

function Crew({ onPick }: { onPick: Pick }) {
  const speaking = useRef(0);
  useFrame(({ clock }) => { speaking.current = Math.floor(clock.elapsedTime / 3) % PEOPLE.length; });
  return (
    <>
      {PEOPLE.map((_, i) => (
        <Clickable key={i} id={`persona-${i}`} onPick={onPick}>
          <Person i={i} speaking={speaking} />
          <Mic i={i} />
        </Clickable>
      ))}
    </>
  );
}

function Nodes() {
  const pts = useMemo(() => Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * 4, 4.4 + Math.sin(i * 1.7) * 0.4, Math.sin(a) * 4);
  }), []);
  const grp = useRef<THREE.Group>(null);
  useFrame((_, d) => { if (grp.current) grp.current.rotation.y += Math.min(d, 0.05) * 0.08; });
  return (
    <group ref={grp}>
      {pts.map((p, i) => (
        <Float key={i} speed={2} floatIntensity={0.4}>
          <mesh position={p}><sphereGeometry args={[0.06, 12, 12]} /><meshStandardMaterial color={i % 2 ? MINT : TURQ} emissive={i % 2 ? MINT : TURQ} emissiveIntensity={0.8} /></mesh>
        </Float>
      ))}
    </group>
  );
}

export default function PodcastRoom({ path, focus, onPick }: { path: string; focus: ZoneId | null; onPick: Pick }) {
  return (
    <Canvas camera={{ position: [9, 7.5, 9], fov: 45 }} dpr={[1, 1.75]} onCreated={({ gl }) => gl.domElement.parentElement?.parentElement?.setAttribute("data-scene-ready", "1")}>
      <color attach="background" args={["#141c26"]} />
      <fog attach="fog" args={["#141c26", 14, 28]} />
      <ambientLight intensity={0.6} />
      <hemisphereLight args={["#e6fff8", "#3a2e26", 0.8]} />
      <pointLight position={[0, 3.4, 0]} intensity={25} color="#fff1d6" />
      <pointLight position={[-4, 3, -4]} intensity={12} color={MINT} />
      <pointLight position={[4, 3, 2]} intensity={12} color={TURQ} />
      <directionalLight position={[5, 10, 3]} intensity={1} />
      <Room onPick={onPick} />
      <Crew onPick={onPick} />
      <Waves />
      <Nodes />
      <Rig path={path} focus={focus} />
    </Canvas>
  );
}
