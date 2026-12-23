// Staff are rendered in a separate depth layer behind the player. Align each
// frame by the floor plane in the orthographic camera used by bake-staff.
import { smooth } from "./shift.js";
export function office(c, building, staff) {
  function draw(frame, x, y, scale, dir = 1) {
    c.save();
    c.translate(x, y);
    c.scale(scale * dir, scale);
    c.drawImage(
      staff,
      (frame % 10) * 160,
      Math.floor(frame / 10) * 192,
      160,
      192,
      -80,
      -186,
      160,
      192
    );
    c.restore();
  }
  function details(s, t, fade) {
    // The agenda is on the active display. The other two show idle wallpapers.
    const desk = s.desk === 1 ? 466 : 792;
    c.fillStyle = "#18343e";
    c.fillRect(desk - 38, 291, 76, 39);
    for (let i = 0; i < 12; i++) {
      const h = 6 + Math.sin(i * 0.74 + t) * 4 + 1.3 * i;
      c.fillStyle = i === 11 ? "#f3cc87" : "#93c5b6";
      c.fillRect(desk - 34 + i * 5.9, 326 - h, 4, h);
    }
    draw(40 + (Math.floor(t * 9) % 20), desk, 392, 0.9);
    // Return the foreground chair to its correct place in front of the worker.
    c.save();
    c.beginPath();
    c.moveTo(desk - 21, 351);
    c.quadraticCurveTo(desk - 19, 332, desk - 10, 332);
    c.lineTo(desk + 24, 332);
    c.quadraticCurveTo(desk + 34, 332, desk + 30, 348);
    c.lineTo(desk + 27, 367);
    c.lineTo(desk + 14, 374);
    c.lineTo(desk + 6, 375);
    c.lineTo(desk + 6, 388);
    c.lineTo(desk - 6, 388);
    c.lineTo(desk - 6, 375);
    c.lineTo(desk - 28, 370);
    c.lineTo(desk - 30, 353);
    c.closePath();
    c.clip();
    c.drawImage(building, desk - 40, 330, 80, 62, desk - 40, 330, 80, 62);
    c.restore();
    // Two colleagues sit behind the meeting table. One draws her arms in
    // when the thermostat is too cold, then re-joins the discussion.
    c.save();
    c.beginPath();
    c.rect(211, 463, 395, 111);
    c.clip();
    draw(60 + (Math.floor(t * 5.8) % 20), 326, 619, 0.89);
    draw(
      fade.ac < 0.8
        ? 92 + (Math.floor(t * 6) % 8)
        : 80 + (Math.floor(t * 4.2) % 12),
      482,
      619,
      0.89,
      -1
    );
    c.restore();
    c.fillStyle = "#dbbf98";
    c.fillRect(326, 573, 36, 2);
    c.fillStyle = "#ffefd2";
    c.fillRect(326, 572, 36, 2);
    // The person crossing the corridor makes the motion sensors brighten.
    const phase = (t + 2.4) % 18;
    const leg = phase % 9;
    let sign = phase < 9 ? 1 : -1;
    const walk = Math.min(leg / 6, 1);
    const u =
      walk < 0.1
        ? (walk * walk) / 0.18
        : walk > 0.9
          ? 1 - (1 - walk) ** 2 / 0.18
          : (walk - 0.05) / 0.9;
    const x = 635 + 548 * (sign === 1 ? u : 1 - u);
    c.save();
    c.translate(x, 625);
    c.scale(1, 0.18);
    const shadow = c.createRadialGradient(0, 0, 0, 0, 0, 39);
    shadow.addColorStop(0, "#261b1890");
    shadow.addColorStop(1, "#261b1800");
    c.fillStyle = shadow;
    c.fillRect(-40, -40, 80, 80);
    c.restore();
    let frame = Math.floor(u * 6 * 30) % 30;
    if (leg >= 6) {
      const r = smooth((leg - 6.3) / 2.25);
      if (r > 0.5) sign *= -1;
      frame = 30 + Math.round(9 * (1 - Math.abs(2 * r - 1)));
    }
    draw(frame, x, 625, 0.866, sign);
    // Entrance and corridor are occupied in alternation.
    return smooth((x - 695) / 94) * smooth((1184 - x) / 90);
  }
  return details;
}
