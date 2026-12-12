// 05 DON'T ANSWER MOM UPSTAIRS staging: Roblox characters are placed in set.tsx (engine/chars/roblox),
// so the generic stage is empty (no Ricks-Clips people / cars / carts for the gates to track).
import {TOTAL, shotAt} from '../../engine/core/clock';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  return {people: [], carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 3600, nStoryCars: 0};
}
