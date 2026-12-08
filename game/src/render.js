// Canvas rendering: pitch markings, goals, players, ball, scoreboard, clock.
export function drawPitch(ctx) {
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = i % 2 ? '#159947' : '#128a40';
    ctx.fillRect(40 + i * 73.3, 50, 73.3, 440);
  }
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
  ctx.strokeRect(40, 50, 880, 440);
  ctx.beginPath(); ctx.moveTo(480, 50); ctx.lineTo(480, 490); ctx.stroke();
  ctx.beginPath(); ctx.arc(480, 270, 70, 0, 7); ctx.stroke();
  ctx.strokeRect(40, 160, 120, 220); ctx.strokeRect(800, 160, 120, 220);
  ctx.strokeRect(40, 215, 45, 110); ctx.strokeRect(875, 215, 45, 110);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(22, 215, 18, 110); ctx.fillRect(920, 215, 18, 110);
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1;
  for (let y = 220; y < 325; y += 12) {
    ctx.beginPath(); ctx.moveTo(22, y); ctx.lineTo(40, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(920, y); ctx.lineTo(938, y); ctx.stroke();
  }
}
export function drawPlayer(ctx, p, controlled) {
  ctx.fillStyle = 'rgba(0,0,0,.25)';
  ctx.beginPath(); ctx.ellipse(p.x, p.y + 16, 15, 5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = p.kit.shorts; ctx.fillRect(p.x - 9, p.y + 4, 18, 12);
  ctx.fillStyle = p.kit.shirt;
  ctx.beginPath(); ctx.arc(p.x, p.y, 14, 0, 7); ctx.fill();
  ctx.fillStyle = '#f2c79b';
  ctx.beginPath(); ctx.arc(p.x, p.y - 15, 7, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 13px Arial'; ctx.textAlign = 'center';
  ctx.fillText(String(p.number), p.x, p.y + 5);
  if (p === controlled) {
    ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(p.x, p.y, 21, 0, 7); ctx.stroke();
  }
}
export function drawBall(ctx, ball) {
  ctx.fillStyle = 'rgba(0,0,0,.3)';
  ctx.beginPath(); ctx.ellipse(ball.x, ball.y + 9, 11, 4, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(ball.x, ball.y, 11, 0, 7); ctx.fill();
  ctx.fillStyle = '#111111';
  ctx.beginPath(); ctx.arc(ball.x, ball.y, 4.5, 0, 7); ctx.fill();
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2 + ball.x * 0.02;
    ctx.beginPath(); ctx.arc(ball.x + Math.cos(a) * 8, ball.y + Math.sin(a) * 8, 2.4, 0, 7); ctx.fill();
  }
}
export function drawHud(ctx, state) {
  ctx.fillStyle = 'rgba(0,0,0,.72)';
  ctx.fillRect(300, 8, 360, 38);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 24px Arial'; ctx.textAlign = 'center';
  const mm = String(Math.floor(state.clock / 60)).padStart(2, '0');
  const ss = String(Math.floor(state.clock % 60)).padStart(2, '0');
  ctx.fillText(`RED ${state.score.home} - ${state.score.away} BLUE   ${mm}:${ss}`, 480, 36);
  if (state.message) {
    ctx.font = 'bold 44px Arial'; ctx.fillStyle = '#ffd94d';
    ctx.fillText(state.message, 480, 150);
  }
  if (state.over) {
    ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(230, 190, 500, 150);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 40px Arial';
    ctx.fillText('FULL TIME', 480, 245);
    ctx.font = 'bold 30px Arial';
    ctx.fillText(`RED ${state.score.home} - ${state.score.away} BLUE`, 480, 295);
  }
}
