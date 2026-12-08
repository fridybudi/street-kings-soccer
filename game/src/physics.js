// Ball physics: friction, wall bounces, goal detection.
export function stepBall(ball) {
  ball.x += ball.vx; ball.y += ball.vy;
  ball.vx *= 0.985; ball.vy *= 0.985;
  if (ball.y < 58 || ball.y > 502) { ball.vy *= -0.8; ball.y = Math.max(58, Math.min(502, ball.y)); }
  const inMouth = ball.y > 215 && ball.y < 325;
  if (!inMouth && (ball.x < 48 || ball.x > 912)) { ball.vx *= -0.8; ball.x = Math.max(48, Math.min(912, ball.x)); }
  if (inMouth && ball.x < 30) return 'away';
  if (inMouth && ball.x > 930) return 'home';
  return null;
}
export function kick(ball, angle, power) {
  ball.vx = Math.cos(angle) * power;
  ball.vy = Math.sin(angle) * power;
  ball.owner = null;
}
