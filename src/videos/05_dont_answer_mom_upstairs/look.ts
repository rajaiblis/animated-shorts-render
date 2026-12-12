// 05 DON'T ANSWER MOM UPSTAIRS light (R6Rants): dark blue night + ONE warm amber danger colour.
// Street night / upstairs crisis = rbxnight (deep blue), sofa + front-door warm practicals = rbxkitchen,
// day garden = rbxday, day house = rbxhouse. Switches land on sentence cuts (see takes.ts).
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [
  [0, 'rbxnight'],        // s01-05 hook + Sam (kitchen note, stairs, garage)
  [12.42, 'rbxnight'],    // s06 Maya stairs
  [15.08, 'rbxday'],      // s07 Mom in the garden, day
  [17.52, 'rbxnight'],    // s08-10 bathroom boy, shoes, night street
  [24.62, 'rbxhouse'],    // s11-16 day house: rule, in-a-minute, headphones, planted line
  [42.54, 'rbxkitchen'],  // s17-18 night sofa, TV glow warm practical
  [46.74, 'rbxnight'],    // s19-33 crisis: clock, landing, doors (dark blue + amber danger only)
  [79.8, 'rbxkitchen'],   // s34-35 front door key + Mom enters, warm porch light
  [83.6, 'rbxnight'],     // s36-39 twist upstairs, finger to lips, door closes
  [93.44, 'rbxkitchen'],  // s40 hug, warmth back
  [95.56, 'rbxhouse'],    // s41-42 day kitchen ending
  [100.14, 'rbxnight'],   // s43a dark closed upstairs door
  [101.48, 'rbxhouse'],   // s43b fridge note in daylight, safe
];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none; the rbx tods carry the night look) */
export const MOOD = (_f: number) => 0;
