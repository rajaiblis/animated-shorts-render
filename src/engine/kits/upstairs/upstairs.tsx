// ENGINE kit upstairs (2026-12-13, for 05_dont_answer_mom_upstairs): staircase + landing + 3 hallway doors.
// Local coords (metres): ground hall floor y=0, stairs rise toward -z, landing floor y=2.8 (z -3.4..-0.6),
// three doors in the back wall z=-3.2 at x -1.8 / 0 / 1.8. Open front (+z) like the other interior kits,
// so the camera can stand in the hall and look up. Doors open by prop (0..1), warm danger light leaks
// under / around the centre (bedroom) door by `danger` (0..1). Materials from houseMats (wood, wallpaper,
// rug, paint) so it sits in the same world as suburb/house.tsx.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {woodGrain, paintTex, wallpaperTex, oakFloorTex, rugRectTex, fabricTex} from '../suburb/houseMats';

export const UPSTAIRS = {
  landingY: 2.8,
  doorX: [-1.8, 0, 1.8] as number[],
  doorZ: -3.2,
  stairBottomZ: 3.35,
  /** centre-door knob / lock, local coords */
  knob: [0.36, 3.82, -3.08] as [number, number, number],
};

export type UpstairsP = {
  p: [number, number, number];
  ry?: number;
  /** door open amounts 0..1 (left, centre/bedroom, right) */
  doors?: [number, number, number];
  /** warm amber danger light leaking from the centre door, 0..1 */
  danger?: number;
  /** centre-door lock thumb-turn rotation 0..1 (the CLICK beat) */
  lockTurn?: number;
  /** landing lamp / sconce warmth 0..1 */
  lamp?: number;
};

type V3 = [number, number, number];
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tx = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const FONT = '"Archivo Black", Impact, sans-serif';

const B: React.FC<{p: V3; s: V3; m: THREE.Material; r?: V3; shadow?: boolean}> = ({p, s, m, r, shadow = true}) => (
  <mesh position={p} rotation={r} castShadow={shadow} receiveShadow>
    <boxGeometry args={s} /><primitive object={m} attach="material" />
  </mesh>
);
const Cyl: React.FC<{p: V3; r0: number; r1: number; h: number; m: THREE.Material; rot?: V3; seg?: number}> = ({p, r0, r1, h, m, rot, seg = 16}) => (
  <mesh position={p} rotation={rot} castShadow receiveShadow>
    <cylinderGeometry args={[r0, r1, h, seg]} /><primitive object={m} attach="material" />
  </mesh>
);

function useMats() {
  return useMemo(() => {
    const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({roughness: 0.75, metalness: 0, ...o});
    const tex = (t: THREE.Texture, rx = 1, ry = 1) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx, ry); c.needsUpdate = true; return c; };
    return {
      wall: std({map: tex(wallpaperTex('stripe', 41), 3, 2), roughness: 0.92}),
      wallSide: std({map: tex(wallpaperTex('botanical', 43), 3, 2), roughness: 0.92}),
      wains: std({map: tex(paintTex('#43536b', 51), 2, 1), roughness: 0.6}),
      trim: std({map: tex(paintTex('#e8e2d4', 53)), roughness: 0.5}),
      floor: std({map: tex(oakFloorTex('#9a744e', 47), 2.5, 3.5), roughness: 0.55}),
      tread: std({map: tex(woodGrain('#8a6544', 'oak', 49), 1, 1), roughness: 0.5}),
      rail: std({map: tex(woodGrain('#6e4f33', 'walnut', 55)), roughness: 0.45}),
      door: std({map: tex(paintTex('#ddd6c6', 57)), roughness: 0.55}),
      doorDark: std({map: tex(paintTex('#c9c0aa', 59)), roughness: 0.6}),
      runner: std({map: tex(rugRectTex(['#7e2f35', '#a8433c', '#d8b25a', '#40242c'], 'kilim', 61)), roughness: 1}),
      brass: std({color: '#c9973f', roughness: 0.3, metalness: 0.85}),
      dark: std({color: '#070a16', roughness: 1}),
      shade: std({map: tex(fabricTex('#e8d9b8', 'linen', 63)), roughness: 0.9, emissive: '#ffca7a', emissiveIntensity: 0.25}),
      leaf: std({color: '#3f6b46', roughness: 0.9}),
      pot: std({color: '#b5543c', roughness: 0.8}),
      bookA: std({color: '#7e2f35', roughness: 0.8}),
      bookB: std({color: '#2f4e6e', roughness: 0.8}),
      bookC: std({color: '#d8b25a', roughness: 0.8}),
    };
  }, []);
}

function artTex(seed: number) {
  const [c, g] = cv(192, 256);
  const pal = [['#2f4e6e', '#d8b25a', '#8d9d86'], ['#7e2f35', '#efe5d2', '#43536b'], ['#38584a', '#f2cc8f', '#c0673f']][seed % 3];
  g.fillStyle = pal[1]; g.fillRect(0, 0, 192, 256);
  g.fillStyle = pal[0]; g.beginPath(); g.arc(96, 92, 46, 0, 7); g.fill();
  g.fillStyle = pal[2]; g.beginPath(); g.moveTo(0, 256); g.lineTo(64, 150); g.lineTo(128, 220); g.lineTo(192, 140); g.lineTo(192, 256); g.fill();
  g.strokeStyle = 'rgba(30,25,35,.55)'; g.lineWidth = 5; g.strokeRect(8, 8, 176, 240);
  return tx(c);
}

const Door: React.FC<{x: number; open: number; danger: number; lockTurn: number; centre: boolean; M: ReturnType<typeof useMats>}> =
({x, open, danger, lockTurn, centre, M}) => {
  const y0 = UPSTAIRS.landingY, ang = -open * 1.12;   // swings into the dark room
  const glow = centre ? danger : danger * 0.25;
  return (
    <group position={[x, y0, UPSTAIRS.doorZ]}>
      {/* dark room behind + warm glow plane that grows with the danger light */}
      <B p={[0, 1.05, -0.55]} s={[1.1, 2.3, 0.08]} m={M.dark} shadow={false} />
      {glow > 0.02 && (
        <mesh position={[0, 1.02, -0.42]}>
          <planeGeometry args={[0.92, 2.06]} />
          <meshBasicMaterial color="#ff9a2e" transparent opacity={0.08 + glow * 0.34} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      )}
      {/* frame + casing */}
      {[-0.52, 0.52].map((dx) => <B key={dx} p={[dx, 1.06, 0.03]} s={[0.12, 2.2, 0.1]} m={M.trim} />)}
      <B p={[0, 2.2, 0.03]} s={[1.16, 0.12, 0.1]} m={M.trim} />
      {/* leaf on its hinge (left edge) */}
      <group position={[-0.46, 0, 0]} rotation={[0, ang, 0]}>
        <B p={[0.46, 1.05, 0]} s={[0.92, 2.1, 0.055]} m={centre ? M.door : M.doorDark} />
        {[0.52, 1.52].map((yy) => (
          <group key={yy}>
            <B p={[0.46, yy, 0.036]} s={[0.62, 0.78, 0.018]} m={centre ? M.doorDark : M.door} />
            <B p={[0.46, yy, 0.048]} s={[0.5, 0.66, 0.012]} m={centre ? M.door : M.doorDark} />
          </group>
        ))}
        {/* knob + lock thumb-turn */}
        <Cyl p={[0.82, 1.02, 0.055]} r0={0.035} r1={0.035} h={0.03} m={M.brass} rot={[Math.PI / 2, 0, 0]} />
        <mesh position={[0.82, 1.02, 0.11]} castShadow><sphereGeometry args={[0.042, 18, 14]} /><primitive object={M.brass} attach="material" /></mesh>
        {centre && (
          <group position={[0.82, 0.86, 0.075]} rotation={[0, 0, lockTurn * Math.PI / 2]}>
            <B p={[0, 0, 0]} s={[0.035, 0.11, 0.03]} m={M.brass} />
          </group>
        )}
      </group>
      {/* light leaking under the door + a warm pool on the landing floor */}
      {glow > 0.02 && (
        <>
          <mesh position={[0, 0.022, 0.06]}>
            <boxGeometry args={[0.9, 0.03, 0.05]} />
            <meshBasicMaterial color="#ffb347" transparent opacity={0.35 + glow * 0.6} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
          <mesh position={[0, 0.012, 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.15, 1.15]} />
            <meshBasicMaterial color="#ff9a2e" transparent opacity={glow * 0.34} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        </>
      )}
    </group>
  );
};

export const Upstairs: React.FC<{u: UpstairsP}> = ({u}) => {
  const M = useMats();
  const doors = u.doors ?? [0, 0, 0], danger = u.danger ?? 0, lamp = u.lamp ?? 0.6;
  const steps = 14, rise = UPSTAIRS.landingY / steps, run = 0.27;
  const art = useMemo(() => [artTex(0), artTex(1), artTex(2)], []);
  return (
    <group position={u.p} rotation={[0, u.ry ?? 0, 0]}>
      {/* floors */}
      <B p={[0, -0.06, 0.1]} s={[5.7, 0.12, 7.8]} m={M.floor} />
      <B p={[0, UPSTAIRS.landingY - 0.08, -2.0]} s={[5.7, 0.16, 2.9]} m={M.floor} />
      <mesh position={[0, UPSTAIRS.landingY + 0.012, -1.85]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4.6, 1.15]} /><primitive object={M.runner} attach="material" />
      </mesh>
      <mesh position={[0, 0.012, 3.15]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.2, 1.5]} /><primitive object={M.runner} attach="material" />
      </mesh>
      {/* walls: back + sides, wainscot + baseboards + crown */}
      <B p={[0, 2.8, -3.48]} s={[5.7, 5.6, 0.16]} m={M.wall} />
      {[-2.85, 2.85].map((x) => <B key={x} p={[x, 2.8, 0.1]} s={[0.16, 5.6, 7.8]} m={M.wallSide} />)}
      <B p={[0, UPSTAIRS.landingY + 0.46, -3.38]} s={[5.7, 0.92, 0.05]} m={M.wains} />
      <B p={[0, 0.46, -3.38]} s={[5.7, 0.92, 0.05]} m={M.wains} />
      {[-2.76, 2.76].map((x) => (
        <group key={x}>
          <B p={[x, 0.46, 0.1]} s={[0.05, 0.92, 7.8]} m={M.wains} />
          <B p={[x, UPSTAIRS.landingY + 0.46, -2.0]} s={[0.05, 0.92, 2.9]} m={M.wains} />
          <B p={[x, 0.07, 0.1]} s={[0.07, 0.14, 7.8]} m={M.trim} />
          <B p={[x, 5.5, 0.1]} s={[0.09, 0.18, 7.8]} m={M.trim} />
        </group>
      ))}
      <B p={[0, UPSTAIRS.landingY + 0.07, -3.37]} s={[5.7, 0.14, 0.07]} m={M.trim} />
      <B p={[0, 5.5, -3.37]} s={[5.7, 0.18, 0.09]} m={M.trim} />
      {/* ceiling over the landing + beams */}
      <B p={[0, 5.68, -2.0]} s={[5.7, 0.14, 2.9]} m={M.trim} />
      {[-2.9, -2.0, -1.1].map((z) => <B key={z} p={[0, 5.52, z]} s={[5.7, 0.16, 0.14]} m={M.rail} />)}
      {/* staircase: treads, risers, runner, stringers */}
      {Array.from({length: steps}, (_, i) => {
        const y = (i + 1) * rise, z = 3.08 - i * run;
        return (
          <group key={i}>
            <B p={[0, y - 0.045, z]} s={[1.55, 0.09, 0.36]} m={M.tread} />
            <B p={[0, y - rise / 2, z + 0.155]} s={[1.55, rise, 0.05]} m={M.wains} />
            <B p={[0, y + 0.008, z]} s={[0.85, 0.016, 0.34]} m={M.runner} shadow={false} />
          </group>
        );
      })}
      {[-0.83, 0.83].map((x) => (
        <B key={x} p={[x, 1.28, 1.28]} s={[0.09, 0.34, 4.6]} m={M.rail} r={[Math.atan2(UPSTAIRS.landingY, steps * run), 0, 0]} />
      ))}
      {/* banisters: newel posts, balusters, handrails */}
      {[-0.82, 0.82].map((x) => (
        <group key={x}>
          <B p={[x, 0.55, 3.42]} s={[0.13, 1.1, 0.13]} m={M.rail} />
          <mesh position={[x, 1.16, 3.42]} castShadow><sphereGeometry args={[0.085, 16, 12]} /><primitive object={M.rail} attach="material" /></mesh>
          <B p={[x, UPSTAIRS.landingY + 0.55, -0.72]} s={[0.13, 1.1, 0.13]} m={M.rail} />
          <mesh position={[x, UPSTAIRS.landingY + 1.16, -0.72]} castShadow><sphereGeometry args={[0.085, 16, 12]} /><primitive object={M.rail} attach="material" /></mesh>
          {Array.from({length: steps}, (_, i) => {
            const y = (i + 1) * rise, z = 3.08 - i * run;
            return <Cyl key={i} p={[x, y + 0.42, z]} r0={0.022} r1={0.028} h={0.84} m={M.trim} seg={10} />;
          })}
          <B p={[x, 2.32, 1.35]} s={[0.09, 0.07, 4.75]} m={M.rail} r={[Math.atan2(UPSTAIRS.landingY, steps * run), 0, 0]} />
          {/* landing guard rail beside the stair opening */}
          <B p={[x * 2.15, UPSTAIRS.landingY + 0.92, -0.72]} s={[1.75, 0.07, 0.09]} m={M.rail} />
          {[-0.7, -0.35, 0, 0.35, 0.7].map((dx) => (
            <Cyl key={dx} p={[x * 2.15 + dx, UPSTAIRS.landingY + 0.46, -0.72]} r0={0.022} r1={0.028} h={0.92} m={M.trim} seg={10} />
          ))}
        </group>
      ))}
      {/* the three doors */}
      {UPSTAIRS.doorX.map((x, i) => (
        <Door key={x} x={x} open={doors[i]} danger={danger} lockTurn={u.lockTurn ?? 0} centre={i === 1} M={M} />
      ))}
      {danger > 0.02 && <pointLight position={[0, UPSTAIRS.landingY + 1.1, -2.75]} intensity={danger * 3.6} distance={5.5} decay={1.7} color="#ff9a2e" />}
      {/* picture frames between / beside the doors */}
      {[[-0.9, 0], [0.9, 1], [-2.45, 2]].map(([x, seed]) => (
        <group key={x} position={[x, UPSTAIRS.landingY + 1.62, -3.37]}>
          <B p={[0, 0, 0]} s={[0.46, 0.6, 0.04]} m={M.rail} />
          <mesh position={[0, 0, 0.025]}><planeGeometry args={[0.38, 0.52]} />
            <meshStandardMaterial map={art[seed as number]} roughness={0.85} /></mesh>
        </group>
      ))}
      {/* landing side table + lamp + books + plant */}
      <group position={[2.32, UPSTAIRS.landingY, -2.85]}>
        <B p={[0, 0.36, 0]} s={[0.55, 0.05, 0.4]} m={M.rail} />
        {[-0.23, 0.23].map((dx) => [-0.15, 0.15].map((dz) => <B key={dx + ',' + dz} p={[dx, 0.17, dz]} s={[0.045, 0.36, 0.045]} m={M.rail} />))}
        <Cyl p={[-0.12, 0.52, 0]} r0={0.035} r1={0.055} h={0.28} m={M.brass} />
        <Cyl p={[-0.12, 0.76, 0]} r0={0.11} r1={0.15} h={0.2} m={M.shade} seg={20} />
        <B p={[0.14, 0.41, 0.02]} s={[0.2, 0.045, 0.15]} m={M.bookA} r={[0, 0.15, 0]} />
        <B p={[0.14, 0.455, 0.02]} s={[0.17, 0.04, 0.13]} m={M.bookB} r={[0, -0.1, 0]} />
        <B p={[0.14, 0.495, 0.02]} s={[0.14, 0.035, 0.11]} m={M.bookC} r={[0, 0.3, 0]} />
      </group>
      {lamp > 0.02 && <pointLight position={[2.2, UPSTAIRS.landingY + 0.85, -2.7]} intensity={lamp * 3.2} distance={4.5} decay={1.7} color="#ffd9a0" />}
      <group position={[-2.35, UPSTAIRS.landingY, -2.8]}>
        <Cyl p={[0, 0.16, 0]} r0={0.17} r1={0.13} h={0.32} m={M.pot} seg={18} />
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[Math.cos(i * 1.26) * 0.13, 0.55 + (i % 2) * 0.14, Math.sin(i * 1.26) * 0.13]}
            rotation={[Math.sin(i * 1.26) * 0.5, 0, Math.cos(i * 1.26) * 0.5]} castShadow>
            <sphereGeometry args={[0.17, 12, 9]} /><primitive object={M.leaf} attach="material" />
          </mesh>
        ))}
      </group>
      {/* moon window on the left wall over the stairs */}
      <group position={[-2.76, 3.9, 0.6]} rotation={[0, Math.PI / 2, 0]}>
        <B p={[0, 0, -0.03]} s={[1.06, 1.5, 0.06]} m={M.trim} />
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[0.92, 1.36]} />
          <meshBasicMaterial color="#16264f" />
        </mesh>
        <mesh position={[0.24, 0.38, 0.02]}><circleGeometry args={[0.13, 24]} /><meshBasicMaterial color="#e8eefc" /></mesh>
        <B p={[0, 0, 0.03]} s={[0.045, 1.36, 0.03]} m={M.trim} />
        <B p={[0, 0.1, 0.03]} s={[0.92, 0.045, 0.03]} m={M.trim} />
        {[-0.58, 0.58].map((dx) => <B key={dx} p={[dx, -0.05, 0.09]} s={[0.2, 1.62, 0.05]} m={M.wains} />)}
      </group>
      {/* wall sconce by the stairs */}
      <group position={[2.74, 2.15, 1.4]}>
        <B p={[0, 0, 0]} s={[0.05, 0.2, 0.09]} m={M.brass} />
        <Cyl p={[-0.12, 0.1, 0]} r0={0.07} r1={0.1} h={0.14} m={M.shade} seg={16} />
      </group>
      {lamp > 0.02 && <pointLight position={[2.45, 2.3, 1.4]} intensity={lamp * 2.2} distance={4} decay={1.7} color="#ffd9a0" />}
    </group>
  );
};

/** solids for the gates, in world coords for a set placed at p (yaw 0 only) */
export function upstairsSolids(p: V3): [number, number, number, number, number, number, string][] {
  const [x, y, z] = p;
  return [
    [x - 2.93, x - 2.77, y, y + 5.6, z - 3.8, z + 4.0, 'upstairs wall L'],
    [x + 2.77, x + 2.93, y, y + 5.6, z - 3.8, z + 4.0, 'upstairs wall R'],
    [x - 2.85, x + 2.85, y, y + 5.6, z - 3.56, z - 3.4, 'upstairs back wall'],
    [x - 0.85, x + 0.85, y, y + 2.8, z - 0.7, z + 3.3, 'staircase'],
  ];
}

// ---------------------------------------------------------------- props
function noteTex() {
  const [c, g] = cv(512, 640);
  g.fillStyle = '#fdf6df'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = '#c8b98a'; g.lineWidth = 6; g.strokeRect(14, 14, 484, 612);
  g.fillStyle = '#22242e'; g.textAlign = 'center';
  g.font = `900 92px ${FONT}`; g.fillText('IF MOM', 256, 150);
  g.fillText('CALLS,', 256, 262);
  g.fillStyle = '#c22e2e';
  g.font = `900 104px ${FONT}`; g.fillText('LOOK', 256, 402);
  g.fillText('FIRST', 256, 522);
  g.fillStyle = '#22242e'; g.font = `700 40px ${FONT}`; g.fillText('— MOM', 356, 592);
  return tx(c);
}

/** the rule object: fridge note, readable big in the first 2 s */
export const FridgeNote: React.FC<{p: V3; ry?: number; s?: number}> = ({p, ry = 0, s = 1}) => {
  const tex = useMemo(noteTex, []);
  return (
    <group position={p} rotation={[0, ry, -0.03]} scale={s}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.46, 0.58, 0.012]} />
        <meshStandardMaterial map={tex} roughness={0.85} />
      </mesh>
      {[[-0.17, 0.24, '#e0453a'], [0.17, 0.24, '#3a7bd5'], [0, -0.25, '#f2c230']].map(([x, y, c]) => (
        <mesh key={c as string} position={[x as number, y as number, 0.018]} castShadow>
          <sphereGeometry args={[0.028, 14, 10]} />
          <meshStandardMaterial color={c as string} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
};

export const Headphones: React.FC<{p: V3; ry?: number; s?: number}> = ({p, ry = 0, s = 1}) => {
  const M = useMats();
  const band = useMemo(() => new THREE.MeshStandardMaterial({color: '#2a2c38', roughness: 0.45}), []);
  const cup = useMemo(() => new THREE.MeshStandardMaterial({color: '#e0453a', roughness: 0.5}), []);
  void M;
  return (
    <group position={p} rotation={[0, ry, 0]} scale={s}>
      <mesh castShadow>
        <torusGeometry args={[0.19, 0.028, 10, 28, Math.PI]} />
        <primitive object={band} attach="material" />
      </mesh>
      {[-0.19, 0.19].map((x) => (
        <group key={x} position={[x, -0.02, 0]}>
          <Cyl p={[0, 0, 0]} r0={0.085} r1={0.085} h={0.07} m={cup} rot={[0, 0, Math.PI / 2]} seg={20} />
          <Cyl p={[x < 0 ? 0.045 : -0.045, 0, 0]} r0={0.062} r1={0.062} h={0.03} m={band} rot={[0, 0, Math.PI / 2]} seg={20} />
        </group>
      ))}
    </group>
  );
};

function clockTex() {
  const [c, g] = cv(256, 256);
  g.fillStyle = '#fbf8f0'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill();
  g.strokeStyle = '#3a2c22'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.stroke();
  g.fillStyle = '#22242e'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 34px ${FONT}`;
  for (let k = 1; k <= 12; k++) {
    const a = k * Math.PI / 6;
    g.fillText(String(k), 128 + Math.sin(a) * 88, 128 - Math.cos(a) * 88);
  }
  return tx(c);
}

/** wall clock fixed at 9:00 (the crisis hour) */
export const WallClock9: React.FC<{p: V3; ry?: number; s?: number}> = ({p, ry = 0, s = 1}) => {
  const tex = useMemo(clockTex, []);
  const rim = useMemo(() => new THREE.MeshStandardMaterial({color: '#5a4030', roughness: 0.5}), []);
  const hand = useMemo(() => new THREE.MeshStandardMaterial({color: '#1c1e28', roughness: 0.5}), []);
  return (
    <group position={p} rotation={[0, ry, 0]} scale={s}>
      <Cyl p={[0, 0, -0.02]} r0={0.21} r1={0.21} h={0.05} m={rim} rot={[Math.PI / 2, 0, 0]} seg={36} />
      <mesh position={[0, 0, 0.008]}><circleGeometry args={[0.19, 36]} /><meshStandardMaterial map={tex} roughness={0.7} /></mesh>
      <B p={[-0.055, 0, 0.02]} s={[0.11, 0.018, 0.008]} m={hand} shadow={false} />
      <B p={[0, 0.07, 0.024]} s={[0.013, 0.14, 0.008]} m={hand} shadow={false} />
      <mesh position={[0, 0, 0.03]}><sphereGeometry args={[0.016, 12, 10]} /><primitive object={hand} attach="material" /></mesh>
    </group>
  );
};

export const SmallShoes: React.FC<{p: V3; ry?: number; col?: string}> = ({p, ry = 0, col = '#e0453a'}) => {
  const upper = useMemo(() => new THREE.MeshStandardMaterial({color: col, roughness: 0.65}), [col]);
  const sole = useMemo(() => new THREE.MeshStandardMaterial({color: '#f4f1ea', roughness: 0.8}), []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {[-0.075, 0.075].map((x, i) => (
        <group key={x} position={[x, 0, i ? 0.02 : -0.015]} rotation={[0, i ? 0.12 : -0.08, 0]}>
          <B p={[0, 0.018, 0]} s={[0.1, 0.036, 0.26]} m={sole} />
          <B p={[0, 0.065, -0.03]} s={[0.09, 0.07, 0.17]} m={upper} />
          <mesh position={[0, 0.055, 0.085]} scale={[0.9, 0.72, 1.15]} castShadow>
            <sphereGeometry args={[0.05, 16, 12]} /><primitive object={upper} attach="material" />
          </mesh>
          <B p={[0, 0.105, -0.075]} s={[0.07, 0.035, 0.07]} m={sole} />
        </group>
      ))}
    </group>
  );
};
