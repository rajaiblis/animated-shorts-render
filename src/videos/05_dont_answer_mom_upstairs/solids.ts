// 05 solids: suburb houses/lamps (street shots) + upstairs walls + house shell walls (thin, so interior
// cameras are not "inside" them). The staircase box from upstairsSolids is dropped: the stairwell is open
// and a solid box there would false-occlude the landing door the camera is meant to see over the stairs.
import {suburbSolids} from '../../engine/kits/suburb/suburb';
import {upstairsSolids} from '../../engine/kits/upstairs/upstairs';
type Box = [number, number, number, number, number, number, string];
export const HOUSE_P: [number, number, number] = [0, 0, 9];
export const UP_P: [number, number, number] = [30, 0, -40];   // far from HOUSE_P and the street so sets never overlap
const HOUSE_WALLS: Box[] = [
  [-7, 6, 0, 2.8, 4.9, 5.05, 'house back wall'],
  [-7, 6, 0, 2.8, 12.95, 13.1, 'house front wall'],
  [-7.1, -6.95, 0, 2.8, 5, 13, 'house wall L'],
  [5.95, 6.1, 0, 2.8, 5, 13, 'house wall R'],
];
// HOUSE_WALLS are not in SOLIDS: the house interior is only rendered in house shots, and global wall boxes
// would false-occlude street shots looking past that ground. Interior camera placement is checked visually.
export const SOLIDS: Box[] = [...suburbSolids(), ...upstairsSolids(UP_P).filter((b) => b[6] !== 'staircase')];
void HOUSE_WALLS;
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
