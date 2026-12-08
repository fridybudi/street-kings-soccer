// Street Kings Soccer: match loop, keyboard control, passing, sprinting and shooting.
// A 90-second 7v7 match: RED (you) against BLUE, ending at full time.
import { makeTeam, HOME_KIT, AWAY_KIT } from './teams.js';
import { stepBall, kick } from './physics.js';
import { stepAI } from './ai.js';
import { drawPitch, drawPlayer, drawBall, drawHud } from './render.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const keys = {};
let state;

function kickoff(message) {
  state.players = [...makeTeam('home', HOME_KIT), ...makeTeam('away', AWAY_KIT)];
  state.ball = { x: 480, y: 270, vx: 0, vy: 0, owner: null };
  state.controlled = state.players[6];
  state.message = message || '';
  state.messageUntil = performance.now() + 1600;
}
function reset() {
  state = { score: { home: 0, away: 0 }, clock: 0, over: false };
  kickoff('KICK OFF!');
}
addEventListener('keydown', e => { keys[e.key.toLowerCase()] = true; });
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
document.getElementById('restart').onclick = reset;

function controlPlayer() {
  const p = state.controlled;
  const sprint = keys['shift'] && p.stamina > 0;
  const speed = sprint ? 4.6 : 3.1;
  if (sprint) p.stamina = Math.max(0, p.stamina - 0.7);
  else p.stamina = Math.min(100, p.stamina + 0.35);
  let dx = (keys['d'] || keys['arrowright'] ? 1 : 0) - (keys['a'] || keys['arrowleft'] ? 1 : 0);
  let dy = (keys['s'] || keys['arrowdown'] ? 1 : 0) - (keys['w'] || keys['arrowup'] ? 1 : 0);
  const d = Math.hypot(dx, dy) || 1;
  p.x = Math.max(45, Math.min(915, p.x + dx / d * speed));
  p.y = Math.max(55, Math.min(485, p.y + dy / d * speed));
  const ball = state.ball;
  if (Math.hypot(p.x - ball.x, p.y - ball.y) < 26) {
    if (keys[' ']) kick(ball, Math.atan2(270 - ball.y, 930 - ball.x), 13);
    else if (keys['x']) {
      const mates = state.players.filter(m => m.side === 'home' && m !== p && !m.keeper);
      const mate = mates.sort((a, b) =>
        Math.hypot(a.x - ball.x, a.y - ball.y) - Math.hypot(b.x - ball.x, b.y - ball.y))[0];
      kick(ball, Math.atan2(mate.y - ball.y, mate.x - ball.x), 8);
      state.controlled = mate;
    } else {
      ball.x = p.x + 20; ball.y = p.y; ball.vx = 0; ball.vy = 0;
    }
  }
}
function frame() {
  if (!state.over) {
    state.clock += 1 / 60;
    if (state.clock >= 90) { state.over = true; state.message = ''; }
    controlPlayer();
    stepAI(state.players, state.ball, state.controlled);
    const goal = stepBall(state.ball);
    if (goal) {
      state.score[goal]++;
      kickoff(goal === 'home' ? 'GOAL! RED SCORES!' : 'GOAL! BLUE SCORES!');
    }
    if (performance.now() > state.messageUntil) state.message = '';
  }
  drawPitch(ctx);
  for (const p of state.players) drawPlayer(ctx, p, p === state.controlled);
  drawBall(ctx, state.ball);
  drawHud(ctx, state);
  requestAnimationFrame(frame);
}
reset();
frame();
