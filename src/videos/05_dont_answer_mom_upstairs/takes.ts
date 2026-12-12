// 05 DON'T ANSWER MOM UPSTAIRS camera v1 full staging: R6Rants — mostly static, small push-ins,
// eye-level of the kid, hard cut per sentence + cutaway setups on key words (70 setups total).
// Hook pacing kept: s01 fridge note (0-2.58s), s02 door opens in the pause (from 2.58s, opens 2.62-4.5),
// s03 lock CLICK 6.30, s04 Sam's garage, s05 real Mom beside him. Cutaways are extra keys in the same
// take with a 1-frame dolly (dur 0.034, smooth 0) = a hard cut; set.tsx stages by the same cut times.
// Subjects are pos: points (Roblox chars are staged in set.tsx, not in stage people[]).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
/** cutaway setup inside a sentence: hard cut at `at` (real seconds, on a key word) */
const C = (at: number, sub: string[], size: Parameters<typeof K>[2], az: number, el: number, fov: number,
  o: Parameters<typeof K>[6] = {}) => K(at, sub, size, az, el, fov, {move: 'dolly', lead: 0, dur: 0.034, smooth: 0, ...o});
export const TAKES: Take[] = [
  {name: 's01', why: 'HOOK: fridge note big, Noah inside frame freezes, danger light flickers', keys: [K(R.s01, ['pos:4.0,1.25,6.15,0.8'], 'MS', 10, 5, 46, {push: 1.12, sx: -0.04})]},
  {name: 's02', why: 'HOOK: empty-room door opens by itself over the stairs, Noah turns', keys: [K(R.s02, ['pos:30,2.5,-40.4,1.7'], 'FS', 7, -7, 46, {push: 1.08})]},
  {name: 's03', why: 'price: lock thumb-turn CLICKs shut', keys: [K(R.s03, ['pos:30.36,3.82,-43.08,0.3'], 'CU', 20, 3, 44, {push: 1.1})]},
  {name: 's04', why: 'Sam freezes left of frame, garage door + amber leak behind him, red car pushed to edge', keys: [K(R.s04, ['pos:-12.05,1.0,0.1,1.12'], 'MS', -27, 4, 44, {push: 1.08})]},
  {name: 's05', why: 'real Mom beside Sam, mouth closed', keys: [K(R.s05, ['pos:-12.35,1.05,0.55,0.98'], 'MS', -22, 5, 44, {push: 1.06})]},
  {name: 's06', why: 'Maya at the stair foot hears come upstairs; cut to her bedroom door ajar', keys: [
    K(R.s06, ['pos:30,2.15,-39.95,1.9'], 'FS', -8, -6, 46, {push: 1.07}),
    C(14.12, ['pos:30,3.8,-43.0,0.72'], 'CU', -11, -2, 44, {push: 1.12, why: 'from her bedroom: door ajar, amber leak'})]},
  {name: 's07', why: 'day: Mom outside watering the flowers; cut closer as she waves, mouth smiling', keys: [
    K(R.s07, ['pos:-13.8,1.0,3.1,1.12'], 'MS', -15, 6, 44, {push: 1.05}),
    C(16.14, ['pos:-13.4,1.28,2.6,0.55'], 'CU', -10, 4, 44, {push: 1.08, why: 'watering the flowers: Mom waves'})]},
  {name: 's08', why: 'one boy answered the bathroom door, walks in trance-like', keys: [K(R.s08, ['pos:28.2,3.6,-43.15,0.78'], 'MS', 14, 2, 46, {push: 1.08})]},
  {name: 's09', why: 'small shoes outside the locked door; cut tight for the knock from inside', keys: [
    K(R.s09, ['pos:28.2,3.35,-43.05,0.72'], 'MS', 17, 8, 44, {push: 1.07}),
    C(21.52, ['pos:28.2,3.3,-43.0,0.58'], 'CU', 12, 7, 44, {push: 1.1, why: 'the locked door: shoes CU, knock knock'})]},
  {name: 's10', why: 'only one rule: night street dark windows; cut to Noah under the dark house', keys: [
    K(R.s10, ['pos:0,1.6,5.5,2.2'], 'WS', 0, 8, 42, {push: 1.06}),
    C(23.52, ['pos:0,1.15,6.2,0.55'], 'CU', 18, 4, 46, {push: 1.1, why: 'one rule: Noah worried CU'})]},
  {name: 's11', why: 'never answer until you see Mom mouth move: two-shot, then Noah watching her mouth', keys: [
    K(R.s11, ['pos:1.42,1.2,8.62,0.72'], 'MS', 18, 5, 46, {push: 1.07}),
    C(26.16, ['pos:1.85,1.18,8.9,0.48'], 'CU', 24, 4, 46, {push: 1.1, why: "mom's mouth move: Noah eyes on her mouth"})]},
  {name: 's12', why: 'Me? Noah, never listens to Mom (day); push to his grin, Mom angry behind', keys: [
    K(R.s12, ['pos:1.95,1.05,8.95,0.68'], 'MS', 26, 5, 46, {push: 1.05}),
    C(29.48, ['pos:1.7,1.18,9.2,0.5'], 'CU', 20, 4, 46, {push: 1.08, why: 'never listen: Noah grin CU'})]},
  {name: 's13', why: 'in a minute montage: dinner, homework, shoes, then the shrug', keys: [
    K(R.s13, ['pos:1.0,1.0,8.6,0.72'], 'MS', 66, 7, 46, {push: 1.04}),
    C(31.6, ['pos:1.25,1.0,8.35,0.68'], 'MS', 14, 7, 46, {push: 1.04, why: 'homework: book on the table, Mom pointing'}),
    C(32.04, ['pos:0.72,0.85,12.05,0.78'], 'MS', -21, 8, 46, {push: 1.04, why: 'shoes: by the front door, Noah looks down'}),
    C(32.6, ['pos:1.95,1.05,8.95,0.68'], 'MS', -24, 5, 46, {push: 1.07, why: 'I always say in a minute: shrug'})]},
  {name: 's14', why: 'pretends headphones are still on; cut to Mom hands on hips', keys: [
    K(R.s14, ['pos:1.85,1.1,9.0,0.62'], 'MS', 24, 5, 46, {push: 1.06}),
    C(35.4, ['pos:2.85,1.3,8.3,0.52'], 'CU', -18, 4, 46, {push: 1.08, why: 'headphones: Mom angry CU'})]},
  {name: 's15', why: 'planted line: Mom kneels eye-level; cut CU on a house can not wait', keys: [
    K(R.s15, ['pos:0.78,1.0,10.48,0.68'], 'MS', 22, 4, 46, {push: 1.07}),
    C(38.98, ['pos:0.4,1.04,10.2,0.46'], 'CU', 18, 3, 46, {push: 1.1, why: "a house can't: Mom mouth CU, her own words"})]},
  {name: 's16', why: 'Noah shrugs it off, Mom sighs behind', keys: [K(R.s16, ['pos:1.85,1.05,9.0,0.6'], 'MS', -26, 5, 46, {push: 1.04})]},
  {name: 's17', why: 'then one night Mom worked late: dark sofa, TV glow; cut Noah worried', keys: [
    K(R.s17, ['pos:3.05,1.05,11.55,0.78'], 'MS', 56, 7, 46, {push: 1.06}),
    C(43.4, ['pos:3.0,1.02,11.2,0.46'], 'CU', 62, 5, 46, {push: 1.09, why: 'Mom worked late: Noah CU'})]},
  {name: 's18', why: 'just Noah and little brother Leo on the sofa; cut Leo asleep', keys: [
    K(R.s18, ['pos:3.05,0.95,11.6,0.72'], 'MS', 58, 8, 46, {push: 1.05}),
    C(45.62, ['pos:3.0,0.92,12.0,0.44'], 'CU', 60, 6, 46, {push: 1.08, why: 'little brother Leo: asleep CU'})]},
  {name: 's19', why: 'nine o clock: clock CU, then both look up the stairs (music beat)', keys: [
    K(R.s19, ['pos:1.8,2.18,5.2,0.34'], 'CU', 8, 2, 44, {push: 1.12}),
    C(47.6, ['pos:30,2.35,-39.85,1.85'], 'FS', 6, -6, 46, {push: 1.1, why: 'we heard her upstairs: boys turn up'})]},
  {name: 's20', why: 'Leo come here sweetie: landing door ajar amber; cut boys reaction', keys: [
    K(R.s20, ['pos:30,3.62,-42.55,1.28'], 'MS', 8, -5, 46, {push: 1.12}),
    C(50.12, ['pos:30,0.95,-36.45,0.72'], 'CU', -16, 4, 46, {push: 1.1, why: 'come here sweetie: boys freeze, mouths shut'})]},
  {name: 's21', why: 'Leo stands and starts to answer, steps to the stairs', keys: [K(R.s21, ['pos:30.15,0.9,-36.55,0.78'], 'MS', 26, 4, 46, {push: 1.07})]},
  {name: 's22', why: 'Noah grabs Leo; cut CU hand over Leo mouth', keys: [
    K(R.s22, ['pos:30.05,0.95,-36.5,0.72'], 'MS', 24, 4, 46, {push: 1.07}),
    C(54.0, ['pos:30.15,0.92,-36.5,0.66'], 'CU', 22, 5, 46, {push: 1.1, why: 'covered his mouth: hand CU'})]},
  {name: 's23', why: 'in a minute, we wait: Noah holds Leo, whispers', keys: [K(R.s23, ['pos:30.0,0.98,-36.5,0.8'], 'MS', 17, 4, 46, {push: 1.08})]},
  {name: 's24', why: 'the voice called again faster: door opens wider, danger flickers', keys: [K(R.s24, ['pos:30,3.7,-42.75,1.08'], 'MS', 10, -3, 46, {push: 1.13})]},
  {name: 's25', why: 'Leo come here come here: push up the stairs; cut boys flinch', keys: [
    K(R.s25, ['pos:30,2.5,-40.05,1.78'], 'FS', -6, -7, 46, {push: 1.13}),
    C(60.42, ['pos:30,0.95,-36.45,0.68'], 'CU', -20, 4, 46, {push: 1.1, why: 'come here again: boys flinch, mouths shut'})]},
  {name: 's26', why: 'crying like Mom: Leo pulls at Noah; cut the empty door sobbing light', keys: [
    K(R.s26, ['pos:30.05,0.9,-36.55,0.8'], 'MS', 68, 4, 46, {push: 1.06}),
    C(61.66, ['pos:30,3.85,-43.0,0.64'], 'CU', 12, 0, 44, {push: 1.12, why: 'crying: empty doorway, nobody there'})]},
  {name: 's27', why: 'please baby I am hurt help me: empty doorway push-in, no one to help', keys: [K(R.s27, ['pos:30,3.85,-43.1,0.6'], 'CU', 12, 1, 44, {push: 1.14})]},
  {name: 's28', why: 'Leo pulled so hard my hand slipped: profile struggle toward stairs', keys: [K(R.s28, ['pos:30.05,0.9,-36.55,0.85'], 'MS', 72, 4, 46, {push: 1.06})]},
  {name: 's29', why: 'then the voice called my name: Noah freezes CU', keys: [K(R.s29, ['pos:29.58,1.12,-36.45,0.5'], 'CU', 19, 3, 46, {push: 1.11})]},
  {name: 's30', why: 'Noah x4: all three hallway doors open one by one; cut boys backing away', keys: [
    K(R.s30, ['pos:30,3.8,-43.0,1.92'], 'FS', 0, -2, 46, {push: 1.08}),
    C(70.82, ['pos:30,0.98,-36.35,0.7'], 'CU', -18, 4, 46, {push: 1.1, why: 'fourth Noah: boys back away, mouths shut'})]},
  {name: 's31', why: 'it came from everywhere: empty kitchen, empty bathroom door, empty hallway', keys: [
    K(R.s31, ['pos:3.55,1.25,6.2,0.95'], 'MS', 27, 6, 46, {push: 1.08}),
    C(72.9, ['pos:28.2,3.65,-43.0,0.62'], 'MS', 18, 3, 46, {push: 1.09, why: 'the bathroom: door open, empty, towel still'}),
    C(73.56, ['pos:30,3.62,-42.7,1.72'], 'FS', 4, -3, 46, {push: 1.09, why: 'everywhere: all doors open, hallway empty'})]},
  {name: 's32', why: 'held Leo and counted to sixty: eyes shut, counting fingers; cut CU', keys: [
    K(R.s32, ['pos:30.0,0.98,-36.5,0.82'], 'MS', 16, 4, 46, {push: 1.06}),
    C(75.44, ['pos:29.62,1.1,-36.48,0.5'], 'CU', 22, 3, 46, {push: 1.1, why: 'counted to sixty: Noah CU'})]},
  {name: 's33', why: 'a real mom can wait a house can not: doors shake; cut boys holding on', keys: [
    K(R.s33, ['pos:30,3.15,-40.7,1.82'], 'FS', 5, -5, 46, {push: 1.11}),
    C(78.5, ['pos:30,0.98,-36.45,0.7'], 'CU', -17, 4, 46, {push: 1.1, why: "a house can't: boys hold on"})]},
  {name: 's34', why: 'then a key turned in the front door: boys freeze, cut key CU (music beat)', keys: [
    K(R.s34, ['pos:0.55,1.1,12.15,0.88'], 'MS', 13, 5, 46, {push: 1.07}),
    C(80.42, ['pos:0.52,1.0,12.88,0.3'], 'CU', 168, 3, 44, {push: 1.12, why: 'key turned: lock CU, porch light under door'})]},
  {name: 's35', why: 'Mom walked in holding her bag, boys stare', keys: [K(R.s35, ['pos:0.68,1.1,12.0,0.82'], 'MS', -52, 5, 46, {push: 1.07})]},
  {name: 's36', why: 'TWIST one picture: real Mom downstairs mouth closed, her voice calls from the lit landing above', keys: [K(R.s36, ['pos:30,2.35,-39.65,2.0'], 'FS', 4, -4, 46, {push: 1.09})]},
  {name: 's37', why: 'Mom looked up, her mouth never moved: CU closed mouth, eyes up', keys: [K(R.s37, ['pos:29.45,1.38,-36.65,0.5'], 'CU', 17, 2, 46, {push: 1.12})]},
  {name: 's38', why: 'she put one finger to her lips, boys copy the silence', keys: [K(R.s38, ['pos:29.62,1.18,-36.6,0.78'], 'MS', 13, 3, 46, {push: 1.08})]},
  {name: 's39', why: 'upstairs the bedroom door slowly closed itself, danger dies (music beat)', keys: [K(R.s39, ['pos:30,3.85,-43.05,0.88'], 'MS', 10, 0, 44, {push: 1.09})]},
  {name: 's40', why: 'nobody answered not even me: family hug, warm light back', keys: [K(R.s40, ['pos:30,1.02,-36.55,1.05'], 'MS', 11, 5, 46, {push: 1.06})]},
  {name: 's41', why: 'day: Mom calls from the kitchen; Noah answers fast, runs to her', keys: [
    K(R.s41, ['pos:3.2,1.2,7.6,0.78'], 'MS', 24, 5, 46, {push: 1.05}),
    C(96.78, ['pos:2.35,1.05,8.45,0.78'], 'MS', 34, 5, 46, {push: 1.06, why: 'I answer fast: Noah runs in'})]},
  {name: 's42', why: 'but first I always look at her mouth: Mom smile CU, then Noah grin', keys: [
    K(R.s42, ['pos:3.35,1.36,7.35,0.5'], 'CU', -14, 4, 46, {push: 1.1}),
    C(99.08, ['pos:2.58,1.12,8.18,0.48'], 'CU', 22, 4, 46, {push: 1.09, why: 'look at her mouth: Noah checks, grins'})]},
  {name: 's43', why: 'never answer Mom upstairs: dark closed door, then the fridge note in daylight', keys: [
    K(R.s43, ['pos:30,3.72,-42.9,1.02'], 'MS', 8, -1, 46, {push: 1.08}),
    C(101.48, ['pos:4.08,1.32,6.05,0.68'], 'MS', 12, 4, 46, {push: 1.12, why: 'mom upstairs: note again, Noah safe beside it'})]},
];
// no operator smoothing across a cutaway: the key before a hard cut must not blend into the next setup
for (const tk of TAKES) tk.keys.forEach((k, j) => { if (j < tk.keys.length - 1) k.smooth = 0; });
export const KICKS: Kick[] = [
  {t: 6.3, a: 1.6, z: 0.012},    // lock CLICK
  {t: 22.35, a: 1.1, z: 0.008},  // knock from inside
  {t: 48.04, a: 1.4, z: 0.01},   // upstairs voice lands
  {t: 70.82, a: 1.8, z: 0.014},  // fourth Noah
  {t: 80.66, a: 1.2, z: 0.008},  // key turns
  {t: 83.84, a: 2.0, z: 0.016},  // twist: voice keeps calling
  {t: 92.85, a: 1.3, z: 0.01},   // door closes itself
];
export const WHIPS: Whip[] = []; export const FLASHES: Flash[] = [];
