// 05 DON'T ANSWER MOM UPSTAIRS (v1 full staging, 2026-12-13): R6Rants night — dark blue + ONE warm
// amber danger colour. 70 setups (takes.ts): one shot per sentence + cutaways on key words; this file
// stages by the same cut times. Hook kept: rule 0-2.58 fridge note, empty-room door opens 2.62-4.5
// (creak in bed), lock CLICK 6.30, Sam's garage, real Mom beside him.
// Lip sync: each mouth only on its own words. Noah narrates except Mom's planted line (s15) and the
// house-voice quotes (s06 quote, s20, s25, s27, s30) where his mouth must NOT move; Mom talks only
// s15; Leo only his "Com—" (s21). Roblox characters live here, not in stage people[].
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb} from '../../engine/kits/suburb/suburb';
import {House} from '../../engine/kits/suburb/house';
import {Upstairs, FridgeNote, Headphones, WallClock9, SmallShoes} from '../../engine/kits/upstairs/upstairs';
import {Roblox, robloxPoint, sitHeight, type RExpr, type RobloxP} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {HOUSE_P, UP_P} from './solids';
import {TAKES} from './takes';
import {MOUTH} from './mouth';

/** lip sync: mouth follows the voice loudness, only on this character's own words */
const talkAt = (t: number, ranges: [number, number][]) => {
  if (!ranges.some(([a, b]) => t >= a - 0.03 && t <= b + 0.03)) return 0;
  const v = MOUTH[Math.round(t * 30)] ?? 0; return v * (0.75 + 0.25 * Math.sin(t * 31));
};
/** Noah narrates; silent for Mom's planted line (37.46-39.80), the house-voice quotes
 *  (s06 13.10-13.84, s20 48.92-49.22 + 50.12-50.56, s25 59.70-60.70, s27 63.14-64.84,
 *  s30 69.44-70.98) and Leo's "Com—" (52.40-52.54) */
const NOAH_TALK: [number, number][] = [[0, 13.08], [13.86, 37.44], [39.82, 48.9], [49.4, 49.78],
  [50.58, 52.38], [52.56, 59.68], [60.72, 63.12], [64.86, 69.42], [71.0, 102.6]];
const MOM_TALK: [number, number][] = [[37.46, 39.8]];   // only "a real mom can wait. A house can't."
const LEO_TALK: [number, number][] = [[52.4, 52.56]];   // only "Com—"

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'mom-upstairs/voice.mp3', bed: 'mom-upstairs/bed.mp3'};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** danger-light flicker: mostly on, with nervous dropouts */
const flick = (t: number, base = 1) => base * Math.max(0.15, 0.78 + 0.22 * Math.sin(t * 23) * Math.sin(t * 7.3 + 1.7) - (Math.sin(t * 3.1) > 0.93 ? 0.55 : 0));
/** sobbing flicker for the crying door: slow swells */
const sob = (t: number, base = 1) => base * (0.55 + 0.45 * Math.pow(Math.max(0, Math.sin((t - 61.66) * 4.4)), 1.5));
/** knock rattle envelope (knocks at 22.35 / 22.62 from inside the locked door) */
const knock = (t: number) => [22.35, 22.62].reduce((s, k) => s + (t >= k ? Math.exp(-(t - k) * 14) * Math.sin((t - k) * 90) : 0), 0);

/** face key 45 deg off the camera axis + a cool back/rim light, following the CURRENT setup's subject */
const SUBJ = (n: string, t: number): THREE.Vector3 => {
  const tk = TAKES.find((x) => x.name === n); if (!tk) return new THREE.Vector3();
  let key = tk.keys[0]; for (const k of tk.keys) if (k.at <= t + 0.001) key = k;
  const m = /pos:([-\d.]+),([-\d.]+),([-\d.]+)/.exec(key.sub[0]);
  return m ? new THREE.Vector3(+m[1], +m[2], +m[3]) : new THREE.Vector3();
};
const FaceKey: React.FC<{n: string; t: number; cam: THREE.Vector3; i?: number}> = ({n, t, cam, i = 2.6}) => {
  const s = SUBJ(n, t);
  const d = new THREE.Vector3(cam.x - s.x, 0, cam.z - s.z); if (d.lengthSq() < 1e-6) d.set(0, 0, 1); d.normalize();
  const key = d.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.8);
  return (<>
    <pointLight position={[s.x + key.x * 1.15, s.y + 0.55, s.z + key.z * 1.15]} intensity={i} distance={3.6} decay={1.8} color="#ffe2c4" />
    <pointLight position={[s.x - d.x * 1.35, s.y + 0.8, s.z - d.z * 1.35]} intensity={1.6} distance={3.4} decay={1.8} color="#8fb4ff" />
  </>);
};

const NOTE_P: V3 = [4.32, 1.46, 5.83];       // on the fridge door (house at HOUSE_P)
const UP = (x: number, y: number, z: number): V3 => [UP_P[0] + x, UP_P[1] + y, UP_P[2] + z];
const NB: V3 = UP(-0.45, 0, 3.55), LB: V3 = UP(0.38, 0, 3.5);   // Noah / Leo at the stair foot

/** door open amounts + danger level + landing lamp per shot (the house acting on its own) */
function doorsFor(n: string, t: number): {doors: [number, number, number]; danger: number; lock: number; lamp: number} {
  switch (n) {
    case 's02': return {doors: [0, sm((t - 2.62) / 1.9) * 0.55, 0], danger: flick(t, 0.35 + sm((t - 2.62) / 1.9) * 0.65), lock: 0, lamp: 0.3};
    case 's03': return {doors: [0, 0.55 * (1 - sm((t - 5.85) / 0.45)), 0], danger: flick(t, 0.9), lock: sm((t - 6.22) / 0.3), lamp: 0.3};
    case 's06': return {doors: [0, 0.14 + sm((t - 13.1) / 1.1) * 0.42, 0], danger: flick(t, 0.8), lock: 0, lamp: 0.25};
    case 's08': { const o = sm((t - 18.5) / 0.8) * 0.78 * (1 - sm((t - 19.28) / 0.34));
      return {doors: [o, 0, 0], danger: flick(t, 0.55), lock: sm((t - 19.45) / 0.2), lamp: 0.25}; }
    case 's09': return {doors: [Math.max(0, knock(t)) * 0.02, 0, 0], danger: 0.22, lock: 1, lamp: 0.2};
    case 's19': return {doors: [0, 0.05 + sm((t - 48.04) / 0.5) * 0.14, 0], danger: flick(t, 0.45), lock: 0, lamp: 0.22};
    case 's20': return {doors: [0, 0.19 + sm((t - 49.42) / 1.2) * 0.36, 0], danger: flick(t, 0.95), lock: 0, lamp: 0.2};
    case 's21': case 's22': case 's23': return {doors: [0, 0.55, 0], danger: flick(t, 0.85), lock: 0, lamp: 0.2};
    case 's24': return {doors: [0, 0.55 + sm((t - 57.88) / 1.0) * 0.28, 0], danger: flick(t, 1), lock: 0, lamp: 0.18};
    case 's25': return {doors: [0, 0.83, 0], danger: flick(t, 1), lock: 0, lamp: 0.18};
    case 's26': return {doors: [0, 0.85, 0], danger: sob(t, 0.95), lock: 0, lamp: 0.18};
    case 's27': return {doors: [0, 0.88, 0], danger: sob(t, 0.9), lock: 0, lamp: 0.16};
    case 's28': case 's29': return {doors: [0, 0.88, 0], danger: flick(t, 0.95), lock: 0, lamp: 0.18};
    case 's30': return {doors: [sm((t - 69.92) / 0.55) * 0.82, 0.88 + sm((t - 70.82) / 0.4) * 0.08,
      sm((t - 70.36) / 0.35) * 0.82], danger: flick(t, 1), lock: 0, lamp: 0.15};
    case 's31': return t < 72.9 ? {doors: [0.8, 0.88, 0.82], danger: flick(t, 0.6), lock: 0, lamp: 0.15}
      : t < 73.56 ? {doors: [0.8, 0.88, 0.82], danger: 0.3, lock: 0, lamp: 0.15}
      : {doors: [0.82, 0.92, 0.82], danger: flick(t, 0.9), lock: 0, lamp: 0.15};
    case 's32': return {doors: [0.82, 0.92, 0.82], danger: flick(t, 0.75), lock: 0, lamp: 0.15};
    case 's33': { const sh = 0.055 * Math.sin(t * 26); return {doors: [0.82 + sh, 0.92 - sh, 0.82 + sh], danger: flick(t, 1), lock: 0, lamp: 0.12}; }
    case 's36': case 's37': case 's38': return {doors: [0, 0.82, 0], danger: flick(t, 1), lock: 0, lamp: 0.22};
    case 's39': { const k = sm((t - 91.5) / 1.35); return {doors: [0, 0.82 * (1 - k), 0], danger: flick(t, 1 - k * 0.92), lock: sm((t - 92.8) / 0.25), lamp: 0.22}; }
    case 's40': return {doors: [0, 0, 0], danger: 0.06, lock: 1, lamp: 0.75};
    case 's43': return {doors: [0, 0, 0], danger: 0, lock: 1, lamp: 0.1};
    default: return {doors: [0, 0, 0], danger: 0, lock: 0, lamp: 0.3};
  }
}

// ---------------------------------------------------------------- small props (story-local)
const Bx: React.FC<{p: V3; s: V3; c: string; r?: V3; rough?: number}> = ({p, s, c, r, rough = 0.7}) => (
  <mesh position={p} rotation={r} castShadow receiveShadow>
    <boxGeometry args={s} /><meshStandardMaterial color={c} roughness={rough} /></mesh>);
const Cyl: React.FC<{p: V3; r0: number; r1: number; h: number; c: string; rot?: V3; rough?: number}> = ({p, r0, r1, h, c, rot, rough = 0.6}) => (
  <mesh position={p} rotation={rot} castShadow receiveShadow>
    <cylinderGeometry args={[r0, r1, h, 20]} /><meshStandardMaterial color={c} roughness={rough} /></mesh>);
/** watering can + flower bed for Maya's mom in the garden (s07) */
const Garden: React.FC<{t: number}> = ({t}) => (<>
  {[[-14.35, 1.95], [-13.55, 1.8], [-12.75, 1.95]].map(([x, z], i) => (
    <group key={i} position={[x, 0, z]}>
      <Bx p={[0, 0.14, 0]} s={[0.72, 0.28, 0.42]} c="#7a4a32" />
      {[-0.24, -0.08, 0.08, 0.24].map((dx, j) => (
        <group key={j} position={[dx, 0.28, (j % 2 ? 0.08 : -0.08)]}>
          <Cyl p={[0, 0.13, 0]} r0={0.014} r1={0.014} h={0.26} c="#3f7a3a" />
          <mesh position={[0, 0.3, 0]} castShadow><sphereGeometry args={[0.062, 12, 9]} />
            <meshStandardMaterial color={['#e0453a', '#f2c230', '#e88bb0', '#f4f1ea'][(i + j) % 4]} roughness={0.8} /></mesh>
        </group>))}
    </group>))}
  {/* can in Mom's hand + a soft arc of water */}
  <group position={[-12.98, 0.78, 2.42]} rotation={[0, -0.6, 0.5]}>
    <Cyl p={[0, 0, 0]} r0={0.11} r1={0.13} h={0.24} c="#3a7bd5" rough={0.45} />
    <Cyl p={[0.17, 0.05, 0]} r0={0.02} r1={0.045} h={0.3} c="#3a7bd5" rot={[0, 0, 1.15]} rough={0.45} />
  </group>
  <mesh position={[-12.82, 0.55, 2.28]} rotation={[0.5, 0, 0.35]}>
    <coneGeometry args={[0.16, 0.55, 14, 1, true]} />
    <meshBasicMaterial color="#9fd4ff" transparent opacity={0.28 + 0.08 * Math.sin(t * 9)} depthWrite={false} side={THREE.DoubleSide} />
  </mesh>
</>);
/** dinner plate + homework book on the dining table (s13) */
const TableProps: React.FC<{kind: 'dinner' | 'homework'}> = ({kind}) => kind === 'dinner' ? (<>
  <Cyl p={[1.0, 0.8, 8.92]} r0={0.16} r1={0.12} h={0.03} c="#f4f1ea" rough={0.35} />
  <mesh position={[1.0, 0.845, 8.92]} scale={[1, 0.45, 1]} castShadow><sphereGeometry args={[0.105, 16, 12]} />
    <meshStandardMaterial color="#d98a4a" roughness={0.9} /></mesh>
  <Cyl p={[1.32, 0.85, 8.78]} r0={0.045} r1={0.038} h={0.11} c="#3a7bd5" rough={0.4} />
</>) : (<>
  <Bx p={[1.05, 0.8, 8.42]} s={[0.42, 0.035, 0.3]} c="#2f4e6e" r={[0, 0.18, 0]} />
  <Bx p={[1.05, 0.822, 8.42]} s={[0.38, 0.012, 0.26]} c="#fdfaf0" r={[0, 0.18, 0]} />
  <Cyl p={[1.34, 0.82, 8.55]} r0={0.012} r1={0.012} h={0.2} c="#f2c230" rot={[Math.PI / 2, 0, 0.7]} />
</>);
/** Mom's handbag (s35) */
const Bag: React.FC<{p: V3; ry: number}> = ({p, ry}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Bx p={[0, 0, 0]} s={[0.34, 0.3, 0.13]} c="#8a4a5a" rough={0.55} />
    <Bx p={[0, 0.1, 0.07]} s={[0.3, 0.08, 0.02]} c="#6e3846" rough={0.55} />
    <mesh position={[0, 0.24, 0]} castShadow><torusGeometry args={[0.11, 0.016, 8, 20, Math.PI]} />
      <meshStandardMaterial color="#5a2e3a" roughness={0.5} /></mesh>
  </group>);
/** front-door lock + turning key seen from inside + porch light under the door (s34) */
const FrontDoorKey: React.FC<{t: number}> = ({t}) => {
  const turn = sm((t - 80.42) / 0.55) * Math.PI / 2, glow = 0.35 + sm((t - 80.42) / 0.8) * 0.65;
  return (<>
    <Bx p={[0.52, 0.9, 12.9]} s={[0.09, 0.16, 0.025]} c="#c9973f" rough={0.35} />
    <group position={[0.52, 0.9, 12.87]} rotation={[0, 0, turn]}>
      <Bx p={[0, 0.055, 0]} s={[0.022, 0.11, 0.018]} c="#d8b25a" rough={0.3} />
      <mesh position={[0, 0.135, 0]} castShadow><torusGeometry args={[0.032, 0.009, 8, 18]} />
        <meshStandardMaterial color="#d8b25a" roughness={0.3} metalness={0.7} /></mesh>
    </group>
    <mesh position={[0.9, 0.03, 12.9]}>
      <boxGeometry args={[0.95, 0.035, 0.05]} />
      <meshBasicMaterial color="#ffd9a0" transparent opacity={0.75 * glow} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
    <pointLight position={[0.9, 0.35, 12.55]} intensity={2.6 * glow} distance={3.5} decay={1.7} color="#ffc98a" />
  </>);
};
/** towel on a hook beside the bathroom door so s31b reads as bathroom, empty and still */
const Towel: React.FC = () => (<>
  <Bx p={UP(-1.02, 4.35, -3.34)} s={[0.34, 0.72, 0.035]} c="#7fb6c9" rough={0.95} />
  <Bx p={UP(-1.02, 4.08, -3.32)} s={[0.34, 0.07, 0.04]} c="#f4f1ea" rough={0.95} />
</>);

const STREET = ['s04', 's05', 's07', 's10'];
const isUpstairs = (n: string, t: number) =>
  ['s02', 's03', 's06', 's08', 's09', 's20', 's21', 's22', 's23', 's24', 's25', 's26', 's27', 's28',
   's29', 's30', 's32', 's33', 's36', 's37', 's38', 's39', 's40'].includes(n)
  || (n === 's19' && t >= 47.6) || (n === 's31' && t >= 72.9) || (n === 's43' && t < 101.48);

export const SetBefore: React.FC<P> = ({f, cam}) => {
  const sh = shotAt(f), t = f / 30, n = sh.name;
  const noah = (p: V3, ry: number, expr: RExpr, extra: Partial<RobloxP> = {}) => (
    <Roblox c={{who: 'kid', p, ry, expr, t, blink: true, talk: talkAt(t, NOAH_TALK), ...extra}} />);
  const leo = (p: V3, ry: number, expr: RExpr, extra: Partial<RobloxP> = {}) => (
    <Roblox c={{who: 'leo', p, ry, expr, t, blink: true, talk: talkAt(t, LEO_TALK), ...extra}} />);
  const mom = (p: V3, ry: number, expr: RExpr, extra: Partial<RobloxP> = {}) => (
    <Roblox c={{who: 'mom', p, ry, expr, t, blink: true, talk: talkAt(t, MOM_TALK), ...extra}} />);

  // ---------------------------------------------------------------- street (Sam / Maya garden / rule)
  if (STREET.includes(n)) {
    const day = n === 's07';
    const samP: V3 = [-12.65, 0, 0.65];   // in the driveway left of the car: garage door + amber leak fill the background
    return (<>
      <Suburb night={!day} lampsOff={day} />
      <FaceKey n={n} t={t} cam={cam} i={day ? 1.3 : 3.0} />
      {!day && <pointLight position={[-12.4, 3.9, 7.3]} intensity={5} distance={13} decay={1.7} color="#ffc98a" />}
      {/* amber danger leak under Sam's garage door */}
      {(n === 's04' || n === 's05') && (<>
        <mesh position={[-11.09, 0.06, -1.0]}>
          <boxGeometry args={[3.0, 0.08, 0.06]} />
          <meshBasicMaterial color="#ffb347" transparent opacity={0.7 * flick(t)} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <pointLight position={[-11.09, 0.55, -0.35]} intensity={3.6 * flick(t)} distance={5.5} decay={1.7} color="#ff9a2e" />
      </>)}
      {n === 's04' && <Roblox c={{who: 'sam', p: samP, ry: lerp(0.55, 2.45, sm((t - 8.28) / 0.8)),
        expr: t < 8.28 ? 'neutral' : 'scared', t, blink: true, look: lerp(0.2, -0.3, sm((t - 8.28) / 0.8)), nod: -0.08}} />}
      {n === 's05' && (<>
        <Roblox c={{who: 'sam', p: samP, ry: 2.45, expr: 'scared', t, blink: true, look: 0.55, nod: -0.06}} />
        {mom([-11.95, 0, 0.85], 2.75, 'worried', {look: -0.5, nod: -0.05, arms: {flex: 0.55, abd: 0.3, elbow: 0.7}})}
      </>)}
      {n === 's07' && (<>
        <Garden t={t} />
        <Roblox c={{who: 'maya', p: [-14.65, 0, 4.85], ry: 2.85, expr: t < 16.14 ? 'worried' : 'smile', t, blink: true,
          wave: t >= 16.14 ? 0.55 : 0, waveT: t}} />
        {mom([-13.4, 0, 2.6], 0.55, 'smile', {look: -0.35, wave: t >= 16.14 ? 0.8 : 0.15, waveT: t,
          arms: t < 16.14 ? {flex: 0.85, abd: 0.25, elbow: 0.35} : undefined})}
      </>)}
      {n === 's10' && noah([0, 0, 6.2], 0.12, t < 23.52 ? 'worried' : 'scared', {look: 0.35, nod: -0.06})}
    </>);
  }

  // ---------------------------------------------------------------- upstairs set (stairs / landing)
  if (isUpstairs(n, t)) {
    const d = doorsFor(n, t);
    const backN = {nod: -0.14}, backL = {nod: -0.12};
    const leoP: RobloxP = {who: 'leo', p: UP(0.42, 0, 3.5), ry: 0.18, expr: 'scared', t};
    const leoHead = robloxPoint(leoP, 'head');
    const leoMouth: V3 = [leoHead[0] + Math.sin(0.18) * 0.2, leoHead[1] - 0.07, leoHead[2] + Math.cos(0.18) * 0.2];
    return (<>
      <Upstairs u={{p: UP_P, doors: d.doors, danger: d.danger, lockTurn: d.lock, lamp: d.lamp}} />
      {(n === 's30' || n === 's33' || (n === 's31' && t >= 73.56)) && (<>
        <pointLight position={UP(-1.8, 3.9, -2.75)} intensity={2.4 * flick(t)} distance={3.6} decay={1.7} color="#ff9a2e" />
        <pointLight position={UP(1.8, 3.9, -2.75)} intensity={2.4 * flick(t + 0.7)} distance={3.6} decay={1.7} color="#ff9a2e" />
      </>)}
      <FaceKey n={n} t={t} cam={cam} i={n === 's22' ? 1.45 : 2.5} />
      {n === 's02' && noah(NB, lerp(0.35, 2.6, sm((t - 2.9) / 0.9)), t < 3.3 ? 'neutral' : 'scared',
        {look: lerp(0.4, -0.3, sm((t - 2.9) / 0.9)), nod: -0.1})}
      {n === 's06' && t < 14.12 && <Roblox c={{who: 'maya', p: UP(0.25, 0.6, 2.55), ry: lerp(0.5, 2.85, sm((t - 13.1) / 0.7)),
        expr: t < 13.1 ? 'neutral' : 'scared', t, blink: true, nod: -0.12}} />}
      {n === 's08' && (() => { const k = sm((t - 18.45) / 1.15);
        return <Roblox c={{who: 'sam', p: UP(lerp(-1.3, -1.8, k), 2.8, lerp(-1.45, -2.85, k)), ry: 3.05,
          expr: 'trance', t, blink: true, walk: k * 2.9, stepLen: 0.5, arms: {flex: 0.75, abd: 0.2, elbow: 0.25}}} />; })()}
      {n === 's09' && <SmallShoes p={UP(-1.8, 2.8, -2.68)} ry={0.15} />}
      {(n === 's19' || n === 's25') && t < (n === 's19' ? 99 : 60.42) && (<>
        {noah(NB, 2.95, 'scared', backN)}{leo(LB, 3.05, n === 's19' ? 'wow' : 'scared', backL)}</>)}
      {n === 's20' && t >= 50.12 && (<>
        {noah(NB, 0.35, 'scared', {look: -0.55, nod: -0.16})}
        {leo(LB, 0.18, t < 50.42 ? 'wow' : 'scared', {look: -0.4, nod: -0.14})}</>)}
      {n === 's21' && (() => { const k = sm((t - 51.5) / 0.85);
        return (<>
          {noah(NB, 0.9, 'worried', {look: 0.5, arms: {flex: 0.9, abd: 0.3, elbow: 0.4}})}
          {leo(UP(0.38, 0, lerp(3.5, 3.08, k)), 2.95, 'wow', {walk: k * 0.85, stepLen: 0.5,
            arms: {flex: 0.95, abd: 0.3, elbow: 0.3}, nod: -0.12})}
        </>); })()}
      {(n === 's22' || n === 's23') && (<>
        {noah(UP(-0.12, 0, 3.56), 0.55, n === 's22' ? 'scared' : 'worried', {look: n === 's22' ? 0.45 : -0.5,
          nod: n === 's23' ? -0.1 : 0,
          hands: {space: 'world', k: sm((t - (n === 's22' ? 53.3 : 55.0)) / 0.45),
            l: {at: leoMouth, palm: [-Math.sin(0.18), 0, -Math.cos(0.18)], fingers: [0, 1, 0]},
            r: {at: [UP(0.42,0,3.5)[0] - 0.05, 0.78, LB[2] + 0.12], fingers: [0, 0, -1]}}})}
        {leo(UP(0.42, 0, 3.5), 0.18, n === 's22' ? 'wow' : 'worried', {look: -0.35, nod: -0.08,
          arms: {flex: 0.5, abd: 0.45, elbow: 0.8}})}
      </>)}
      {n === 's25' && t >= 60.42 && (<>
        {noah(NB, 0.35, 'scared', {look: -0.55, nod: -0.16, lean: -0.06})}
        {leo(LB, 0.18, 'sad', {look: -0.4, nod: -0.1, tilt: 0.12})}</>)}
      {n === 's26' && t < 61.66 && (<>
        {noah(UP(-0.2, 0, 3.55), 2.15, 'worried', {look: 0.4, lean: 0.1,
          hands: {space: 'world', k: 1, r: {at: [LB[0] - 0.18, 0.78, LB[2] - 0.1], fingers: [0, -1, 0]}}})}
        {leo(UP(0.38, 0, 3.38), 2.95, 'sad', {nod: -0.1, lean: 0.14, arms: {flex: 1.0, abd: 0.35, elbow: 0.35}})}
      </>)}
      {n === 's28' && (() => { const k = sm((t - 65.6) / 1.3);
        return (<>
          {noah(UP(-0.45, 0, lerp(3.55, 3.32, k)), 2.3, 'scared', {lean: 0.16,
            arms: {flex: 1.15, abd: 0.25, elbow: 0.15}})}
          {leo(UP(0.38, 0, lerp(3.42, 3.0, k)), 2.95, 'sad', {walk: k * 0.85, stepLen: 0.5, lean: 0.18,
            arms: {flex: 1.05, abd: 0.4, elbow: 0.3}, nod: -0.1})}
        </>); })()}
      {n === 's29' && (<>
        {noah(UP(-0.12, 0, 3.56), 0.4, 'scared', {look: -0.6, nod: -0.15, idle: 0.15})}
        {leo(UP(0.42, 0, 3.5), 0.3, 'scared', {look: -0.45, nod: -0.12,
          hands: {space: 'world', k: 1, l: {at: [UP(-0.12,0,3.56)[0] + 0.3, 0.92, NB[2] + 0.08], fingers: [0, -1, 0]}}})}
      </>)}
      {n === 's30' && t >= 70.82 && (() => { const k = sm((t - 70.82) / 0.6);
        return (<>
          {noah(UP(-0.45, 0, 3.55 + k * 0.28), 0.35, 'scared', {look: -0.55, nod: -0.16, lean: -0.08})}
          {leo(UP(0.38, 0, 3.5 + k * 0.28), 0.18, 'scared', {look: -0.4, nod: -0.14, lean: -0.08})}
        </>); })()}
      {n === 's31' && t >= 72.9 && t < 73.56 && <Towel />}
      {n === 's32' && (<>
        {noah(UP(-0.12, 0, 3.56), 0.4, 'sleep', {nod: 0.1 + 0.09 * Math.abs(Math.sin((t - 74.62) * 8.5)), idle: 0.4,
          hands: {space: 'world', k: 1,
            r: {at: [UP(-0.12,0,3.56)[0] - 0.3, 1.16, NB[2] + 0.34], fingers: [0, 1, 0], palm: [0, 0, 1]},
            l: {at: [UP(0.42,0,3.5)[0] + 0.24, 0.82, LB[2] + 0.02], fingers: [0, 0, -1]}}})}
        {leo(UP(0.42, 0, 3.5), 0.22, 'scared', {look: -0.4, nod: -0.1, tilt: 0.14, arms: {flex: 0.6, abd: 0.3, elbow: 0.9}})}
      </>)}
      {n === 's33' && t >= 78.5 && (<>
        {noah(UP(-0.12, 0, 3.56), 0.35, 'scared', {look: -0.55, nod: -0.16,
          hands: {space: 'world', k: 1, l: {at: [UP(0.42,0,3.5)[0] + 0.24, 0.82, LB[2]], fingers: [0, 0, -1]}}})}
        {leo(UP(0.42, 0, 3.5), 0.18, 'scared', {look: -0.4, nod: -0.14, tilt: 0.12})}
      </>)}
      {(n === 's36' || n === 's37' || n === 's38') && (<>
        {/* Mom's face must read in the twist: warm key 45 deg off camera + cool rim, on her not the landing */}
        <pointLight position={UP(0.15, 1.85, 4.45)} intensity={2.6} distance={3.4} decay={1.8} color="#ffe2c4" />
        <pointLight position={UP(-1.35, 2.0, 2.7)} intensity={1.5} distance={3.2} decay={1.8} color="#8fb4ff" />
        {mom(UP(-0.55, 0, 3.35), n === 's36' ? 0.55 : 0.3, n === 's38' ? 'worried' : 'scared',
          {look: -0.62, nod: -0.2,
            hands: n === 's38' ? {k: sm((t - 89.1) / 0.5),
              r: {at: [0.03, 1.33, 0.27], fingers: [0, 1, 0], palm: [0, 0, -1]}} : undefined,
            arms: n === 's36' ? {flex: 0.45, abd: 0.35, elbow: 0.6} : undefined})}
        {n !== 's37' && noah(UP(0.35, 0, 3.6), 2.85, 'scared', {nod: -0.16,
          hands: n === 's38' ? {k: sm((t - 89.5) / 0.5),
            r: {at: [0.02, 1.2, 0.25], fingers: [0, 1, 0], palm: [0, 0, -1]}} : undefined})}
        {n !== 's37' && leo(UP(0.92, 0, 3.52), 2.95, 'scared', {nod: -0.14, tilt: 0.1})}
      </>)}
      {n === 's40' && (<>
        {mom(UP(-0.05, 0, 3.42), 0.15, 'smile', {nod: 0.1, arms: {flex: 0.95, abd: 0.55, elbow: 0.85}})}
        {noah(UP(-0.68, 0, 3.62), -0.55, 'smile', {tilt: -0.14, lean: 0.1, arms: {flex: 0.9, abd: 0.4, elbow: 0.8}})}
        {leo(UP(0.58, 0, 3.6), 0.65, 'smile', {tilt: 0.14, lean: 0.1, arms: {flex: 0.9, abd: 0.4, elbow: 0.8}})}
      </>)}
    </>);
  }

  // ---------------------------------------------------------------- house interior
  const day = ['s11', 's12', 's13', 's14', 's15', 's16', 's41', 's42'].includes(n) || (n === 's43' && t >= 101.48);
  const lamps = day ? 0 : n === 's01' ? 0.14 : n === 's31' ? 0.05 : n === 's34' || n === 's35' ? 0.3 : 0.38;
  return (<>
    <House h={{p: HOUSE_P, night: !day, lamps, tv: n === 's17' || n === 's18', t}} />
    <FaceKey n={n} t={t} cam={cam} i={day ? 1.15 : 2.6} />
    <FridgeNote p={NOTE_P} s={n === 's01' || n === 's43' ? 1.3 : 1} />
    <WallClock9 p={[1.8, 2.18, 5.14]} s={1.15} />
    {n === 's01' && (<>
      {/* amber danger light flickering in from the dark side of the kitchen */}
      <pointLight position={[5.7, 1.1, 6.6]} intensity={4.2 * flick(t)} distance={5} decay={1.7} color="#ff9a2e" />
      <mesh position={[5.05, 0.035, 6.35]}>
        <boxGeometry args={[0.85, 0.05, 0.07]} />
        <meshBasicMaterial color="#ffb347" transparent opacity={0.6 * flick(t)} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {noah([3.58, 0, 7.02], lerp(0.8, 0.25, sm((t - 2.04) / 0.5)), t < 2.04 ? 'neutral' : 'scared',
        {look: lerp(-0.55, 0.6, sm((t - 2.04) / 0.5)), nod: -0.05})}
    </>)}
    {n === 's11' && (<>
      {mom([1.0, 0, 8.35], 0.35, 'smile', {look: 0.4, nod: 0.03})}
      {noah([1.85, 0, 8.9], -0.55, 'worried', {look: -0.45, nod: -0.06})}
    </>)}
    {(n === 's12' || n === 's16' || (n === 's13' && t >= 32.6)) && (<>
      {noah([1.7, 0, 9.2], n === 's13' ? -0.35 : 0.12, n === 's16' ? 'neutral' : 'grin',
        {look: n === 's16' ? 0.55 : -0.3, tilt: n === 's12' ? 0 : 0.1,
          arms: n === 's12' ? undefined : {flex: 0.32, abd: 1.18, elbow: 0.42}})}
      {mom([2.9, 0, 8.2], -0.75, n === 's16' ? 'neutral' : 'angry',
        {arms: {flex: 0.3, abd: 0.9, elbow: 1.7}})}
    </>)}
    {n === 's13' && t < 31.6 && (<>
      <TableProps kind="dinner" />
      {noah([1.0, 0.46 - sitHeight('kid'), 9.38], Math.PI, 'neutral', {sit: 1, sitFix: true, nod: 0.16,
        arms: {flex: 0.75, abd: 0.25, elbow: 0.7}})}
      {mom([1.0, 0, 7.5], 0.1, 'angry', {arms: {flex: 0.55, abd: 0.35, elbow: 0.8}})}
    </>)}
    {n === 's13' && t >= 31.6 && t < 32.04 && (<>
      <TableProps kind="homework" />
      {noah([1.0, 0.46 - sitHeight('kid'), 7.82], 0.15, 'neutral', {sit: 1, sitFix: true, nod: 0.22,
        arms: {flex: 0.8, abd: 0.3, elbow: 0.9}})}
      {mom([1.85, 0, 7.95], -0.85, 'angry', {arms: {flex: 1.05, abd: 0.2, elbow: 0.25}})}
    </>)}
    {n === 's13' && t >= 32.04 && t < 32.6 && (<>
      <SmallShoes p={[0.72, 0, 12.5]} ry={0.4} col="#3a7bd5" />
      {noah([0.18, 0, 11.85], 0.85, 'neutral', {nod: 0.3, look: 0.3})}
      {mom([1.72, 0, 11.55], -0.7, 'angry', {arms: {flex: 0.3, abd: 0.9, elbow: 1.7}})}
    </>)}
    {n === 's14' && (<>
      {noah([1.7, 0, 9.2], 0.18, 'grin', {nod: 0.06 + 0.07 * Math.sin(t * 5.2), tilt: 0.08 * Math.sin(t * 2.6)})}
      <Headphones p={[1.7, 1.5, 9.2]} ry={0.18} s={1.05} />
      {mom([2.85, 0, 8.3], -0.75, 'angry', {arms: {flex: 0.3, abd: 0.92, elbow: 1.75}})}
    </>)}
    {n === 's15' && (<>
      {mom([0.4, -0.36, 10.2], 0.55, t < 38.98 ? 'smile' : 'worried',
        {sit: 0.62, sitFix: true, lean: 0.1, nod: 0.02 + 0.05 * talkAt(t, MOM_TALK),
          arms: {flex: 0.65, abd: 0.3, elbow: 0.55}})}
      {noah([1.15, 0, 10.75], -0.68, t < 38.98 ? 'neutral' : 'worried', {look: -0.35, nod: 0.08})}
    </>)}
    {(n === 's17' || n === 's18') && (<>
      {noah([3.0, 0.45 - sitHeight('kid'), 11.2], Math.PI / 2 - 0.3, n === 's17' ? 'worried' : 'neutral',
        {sit: 1, sitFix: true, look: 0.3})}
      {leo([3.0, 0.45 - sitHeight('leo'), 12.0], Math.PI / 2 - 0.15, 'sleep',
        {sit: 1, sitFix: true, nod: 0.24, tilt: 0.16})}
      <pointLight position={[5.2, 1.3, 11.6]} intensity={2.2 + 0.5 * Math.sin(t * 7.7)} distance={4.5} decay={1.8} color="#9fd4ff" />
    </>)}
    {n === 's31' && (<>
      {/* empty kitchen: nobody there, amber flicker by the fridge note */}
      <pointLight position={[5.0, 1.15, 6.5]} intensity={4.4 * flick(t)} distance={6} decay={1.7} color="#ff9a2e" />
      <mesh position={[4.95, 0.035, 6.4]}>
        <boxGeometry args={[0.9, 0.05, 0.07]} />
        <meshBasicMaterial color="#ffb347" transparent opacity={0.65 * flick(t)} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </>)}
    {n === 's34' && (<>
      {t < 80.42 && (<>
        {noah([0.05, 0, 11.35], 0.25, 'scared', {look: 0.3, nod: -0.05})}
        {leo([0.72, 0, 11.28], 0.1, 'scared', {look: 0.25, tilt: 0.1})}
      </>)}
      <FrontDoorKey t={t} />
    </>)}
    {n === 's35' && (() => { const k = sm((t - 81.85) / 1.1);
      return (<>
        {mom([0.9, 0, lerp(12.55, 11.92, k)], Math.PI + 0.18, 'worried',
          {walk: k * 1.3, stepLen: 0.5, look: -0.35,
            hands: {space: 'world', k: 1, r: {at: [0.52, 0.72, lerp(12.5, 11.88, k)], fingers: [0, -1, 0]}}})}
        <Bag p={[0.5, 0.52, lerp(12.52, 11.9, k)]} ry={0.3} />
        {noah([-0.12, 0, 11.3], 0.65, 'wow', {look: 0.35})}
        {leo([0.5, 0, 11.22], 0.45, 'scared', {look: 0.3, tilt: 0.1})}
      </>); })()}
    {n === 's41' && (<>
      {mom([3.35, 0, 7.35], -0.5, 'smile', {wave: t < 96.78 ? 0.75 : 0.3, waveT: t})}
      {t >= 96.78 && (() => { const k = sm((t - 96.78) / 0.95);
        return noah([lerp(0.85, 2.5, k), 0, lerp(9.55, 8.32, k)], Math.atan2(1.65, -1.23), 'grin',
          {walk: k * 3.4, stepLen: 0.5, stride: 1.35, run: 0.85}); })()}
    </>)}
    {n === 's42' && (<>
      {mom([3.35, 0, 7.35], -0.38, 'smile', {nod: 0.04 + 0.03 * Math.sin(t * 3.1), look: 0.3})}
      {noah([2.58, 0, 8.18], 0.72, t < 99.08 ? 'smile' : 'grin', {look: -0.35, nod: -0.05,
        arms: t >= 99.08 ? {flex: 0.85, abd: 0.35, elbow: 0.5} : undefined})}
    </>)}
    {n === 's43' && (<>
      {noah([3.5, 0, 6.95], 0.3, 'smile', {look: -0.45, nod: 0.05})}
      {mom([2.7, 0, 7.7], -0.55, 'smile', {look: 0.35})}
    </>)}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
void HOUSE_P;
