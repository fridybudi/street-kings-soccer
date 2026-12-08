// Team formations, kits and player creation for Street Kings Soccer.
export const HOME_KIT = { shirt: '#e01b22', shorts: '#ffffff', name: 'RED' };
export const AWAY_KIT = { shirt: '#1450c8', shorts: '#111111', name: 'BLUE' };
const FORMATION = [
  [70,270],[210,110],[210,270],[210,430],[360,160],[360,380],[470,270]
];
export function makeTeam(side, kit) {
  return FORMATION.map(([x,y], i) => ({
    x: side === 'home' ? x : 960 - x, y, homeX: side === 'home' ? x : 960 - x,
    homeY: y, side, kit, number: i + 1, stamina: 100, vx: 0, vy: 0,
    keeper: i === 0
  }));
}
