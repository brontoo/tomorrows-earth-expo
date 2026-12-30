// All coordinates share the camp camera's native 1672 x 940 frame. The
// distant bolt precedes the existing 4.15 s thunder in the flood video.
const clamp = x => Math.min(1, Math.max(0, x));
const random = i => {
  const v = Math.sin(73.381 * i + 35.83) * 43758.235;
  return v - Math.floor(v);
};
const rain = Array.from({ length: 850 }, (_, i) => [
  1690 * random(i),
  960 * random(i + 1000),
  0.56 + 0.65 * random(2000 + i),
]);
const impact = rain.slice(0, 130);
function radiance(ctx, x, y, r, color) {
  const glow = ctx.createRadialGradient(x, y, 1, x, y, r);
  glow.addColorStop(0, color);
  glow.addColorStop(1, "rgba(162,195,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}
export function illuminate(ctx, time, storm, quiet) {
  if (storm > 0) {
    ctx.fillStyle = "rgba(9,32,57," + 0.25 * storm + ")";
    ctx.fillRect(0, 0, 1672, 941);
    radiance(
      ctx,
      415 + time * 25,
      165,
      700,
      "rgba(143,171,195," + storm * 0.28 + ")"
    );
  }
  if (quiet) return;
  const pulse = (at, width) => Math.exp(-(((time - at) / width) ** 2));
  const strike = pulse(2.53, 0.075) + 0.4 * pulse(2.69, 0.14);
  const distant = pulse(12.06, 0.21);
  if (strike + distant < 0.002) return;
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = Math.min(1, strike + 0.66 * distant);
  radiance(
    ctx,
    strike > distant ? 314 : 895,
    145,
    620,
    "rgba(174,198,249,.65)"
  );
  ctx.fillStyle = "rgba(173,196,240,.085)";
  ctx.fillRect(0, 0, 1672, 940);
  if (strike > 0.03) {
    ctx.globalAlpha = 0.64 * strike;
    ctx.beginPath();
    ctx.moveTo(354, 65);
    for (let i = 1; i <= 28; i++)
      ctx.lineTo(354 - 2.3 * i + random(i) * 14, 65 + 6.25 * i);
    ctx.moveTo(333, 134);
    ctx.lineTo(310, 147);
    ctx.lineTo(313, 152);
    ctx.lineTo(287, 178);
    ctx.lineJoin = "round";
    ctx.lineWidth = 5;
    ctx.strokeStyle = "rgba(152,195,255,.28)";
    ctx.stroke();
    ctx.strokeStyle = "#eff9ff";
    ctx.lineWidth = 1.15;
    ctx.stroke();
  }
  ctx.restore();
}
export function downpour(ctx, t, storm) {
  if (storm < 0.04) return;
  // Two rain depths share gusts. Individual drops accelerate across the
  // field of view without reversing velocity when the storm intensifies.
  for (let layer = 0; layer < 2; layer++) {
    const wind = 32 * Math.sin(t * 1.12);
    ctx.beginPath();
    for (let i = layer; i < rain.length; i += 2) {
      const [u, v, d] = rain[i],
        speed = d * (layer ? 740 : 465);
      const y = ((v + t * speed) % 960) - 16;
      const x = ((u + 0.153 * t * speed + wind + 1690) % 1690) - 8;
      const len = (layer ? 14 : 8) * d;
      ctx.moveTo(x, y);
      ctx.lineTo(
        x + len * (0.153 + (35 * Math.cos(t * 1.12)) / speed),
        y + len
      );
    }
    ctx.lineWidth = layer ? 1.1 : 0.75;
    ctx.strokeStyle = "rgba(216,234,255," + storm * (layer ? 0.19 : 0.13) + ")";
    ctx.stroke();
  }
  // Follow the advancing surge from render/crossing.cpp. Rain impacts
  // become short drifting ripples only after the channel fills.
  ctx.beginPath();
  for (const [u, v, d] of impact) {
    const life = (v + t * 3.7) % 1;
    const age = t - 2.25 - u / (39 * 5.9);
    if (age < 1.4 + life * 0.35) continue;
    const x = u + life * 17,
      y = 791 + v * 0.072;
    const radius = life * 6 * d;
    ctx.moveTo(x + radius, y);
    ctx.ellipse(x, y, radius, 0.22 * radius, 0, 0, Math.PI * 2);
    if (life < 0.45) {
      ctx.moveTo(x - 2, y);
      ctx.lineTo(x - 3, y - 5 * Math.sin(7 * life));
    }
  }
  ctx.lineWidth = 0.85;
  ctx.strokeStyle = "rgba(255,246,219," + storm * 0.34 + ")";
  ctx.stroke();
}
