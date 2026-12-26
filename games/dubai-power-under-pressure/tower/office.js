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
  function details(staffNow, t, fade) {
    // The live chart is on the active display. The other two show idle wallpapers.
    const desk = staffNow.desk === 1 ? 466 : 792;
    c.fillStyle = "#18343e";
    c.fillRect(desk - 38, 291, 76, 39);
    for (let i = 0; i < 12; i++) {
      const h = 6 + Math.sin(i * 0.74 + t) * 4 + 1.3 * i;
      c.fillStyle = i === 11 ? "#f3cc87" : "#93c5b6";
      c.fillRect(desk - 34 + i * 5.9, 326 - h, 4, h);
    }
    const { frame, x: workerX, standing, direction } = staffNow;
    draw(frame, workerX, 392 + 4 * standing, 0.9, direction);
    // Return the foreground chair to its correct place in front of the worker.
    c.save();
    c.globalAlpha = 1 - standing;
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
    const { visit, walkerX: x, u } = staffNow;
    let sign = visit < 12 ? -1 : 1;
    c.save();
    c.translate(x, 625);
    c.scale(1, 0.18);
    const shadow = c.createRadialGradient(0, 0, 0, 0, 0, 39);
    shadow.addColorStop(0, "#261b1890");
    shadow.addColorStop(1, "#261b1800");
    c.fillStyle = shadow;
    c.fillRect(-40, -40, 80, 80);
    c.restore();
    let walker = Math.floor(u * 7 * 30) % 30;
    if (u === 1 || u === 0) {
      // Turn toward the corridor only after the discussion is finished.
      const atTable = u === 1;
      const time = atTable ? visit - 7.5 : visit >= 23 ? visit - 23 : visit + 1;
      const duration = atTable ? 9 : 2;
      const turn = smooth((time - duration + 0.94) / 0.64);
      const stand = smooth(Math.min(time, duration - time) / 0.32);
      sign = (atTable ? -1 : 1) * (turn < 0.5 ? 1 : -1);
      walker = 30 + Math.round(2 * stand + 7 * (1 - Math.abs(2 * turn - 1)));
    }
    draw(walker, x, 625, 0.866, sign);
    // Entrance and corridor are occupied in alternation.
    return smooth((x - 695) / 94) * smooth((1184 - x) / 90);
  }
  return details;
}
