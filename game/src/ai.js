// Simple team AI: nearest chases, others hold shape, keeper tracks the ball.
import { kick } from './physics.js';
export function stepAI(players, ball, controlled) {
  for (const side of ['home','away']) {
    const team = players.filter(p => p.side === side && p !== controlled);
    let nearest = null, best = 1e9;
    for (const p of team) {
      if (p.keeper) continue;
      const d = Math.hypot(p.x - ball.x, p.y - ball.y);
      if (d < best) { best = d; nearest = p; }
    }
    for (const p of team) {
      let tx = p.homeX + (ball.x - 480) * 0.18, ty = p.homeY + (ball.y - 270) * 0.12;
      if (p.keeper) { tx = p.homeX; ty = 270 + (ball.y - 270) * 0.55; }
      else if (p === nearest) { tx = ball.x; ty = ball.y; }
      const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy) || 1;
      const speed = p === nearest ? 2.5 : 1.7;
      if (d > 6) { p.x += dx / d * speed; p.y += dy / d * speed; }
      if (Math.hypot(p.x - ball.x, p.y - ball.y) < 24 && !ball.owner) {
        const goalX = side === 'home' ? 930 : 30;
        kick(ball, Math.atan2(270 + (Math.random()*90-45) - ball.y, goalX - ball.x), 7 + Math.random()*4);
      }
    }
  }
}
