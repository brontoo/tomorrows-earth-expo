import { describe, expect, it } from "vitest";
import {
  advance,
  canWalk,
  DURATION,
  forestHealth,
  initial,
  liveCombo,
  remaining,
  START,
  stations,
  type Mission,
} from "../client/src/components/book/worlds/forestMission/mission";

const start = () => advance(initial(), { type: "start", now: 1000 });
const visit = (state: Mission, index: number, now: number) => {
  const position = stations[index];
  const inspected = advance(state, {
    type: "inspect",
    position,
    station: index,
    now,
  });
  return advance(inspected, {
    type: "repair",
    position,
    station: index,
    now: now + 50,
  });
};

describe("Hidden Forest timed mission", () => {
  it("collects evidence before repair, checks range, and rewards each action only once", () => {
    const s = start();
    const command = { position: stations[0], station: 0, now: 1200 };
    expect(advance(s, { ...command, type: "repair" })).toBe(s);
    expect(
      advance(s, { ...command, type: "inspect", position: { x: 100, z: 100 } })
    ).toBe(s);
    expect(advance(s, { ...command, type: "inspect", station: 1 })).toBe(s);
    const found = advance(s, { ...command, type: "inspect" });
    expect([
      found.found,
      found.fixed,
      found.score,
      forestHealth(found),
    ]).toEqual([1, 0, 40, 12]);
    expect(advance(found, { ...command, type: "inspect" })).toBe(found);
    const fixed = advance(found, { ...command, type: "repair" });
    expect([fixed.fixed, fixed.score]).toEqual([1, 120]);
    expect(advance(fixed, { ...command, type: "repair" })).toBe(fixed);
  });
  it("caps quick combos at three and clears idle streaks", () => {
    const s = visit(
      visit(visit(visit(start(), 0, 2000), 1, 5000), 2, 9000),
      3,
      12000
    );
    expect(s.combo).toBe(3);
    expect(liveCombo(s, 40000)).toBe(1);
    expect(visit(s, 4, 41000).combo).toBe(1);
  });
  it("preserves partial recovery after timeout and rejects an interaction at the deadline", () => {
    const s = visit(start(), 0, 2000);
    const late = advance(s, {
      type: "inspect",
      station: 1,
      position: stations[1],
      now: 1000 + DURATION,
    });
    expect([
      late.phase,
      late.found,
      late.fixed,
      late.score,
      forestHealth(late),
    ]).toEqual(["expired", 1, 1, 120, 19]);
    expect(remaining(late, 900000)).toBe(0);
  });
  it("does not spend mission time or permit work while paused", () => {
    const s = advance(start(), { type: "pause", now: 4000 });
    expect(remaining(s, 70000)).toBe(DURATION - 3000);
    expect(
      advance(s, {
        type: "inspect",
        station: 0,
        position: stations[0],
        now: 70000,
      })
    ).toBe(s);
    const resumed = advance(s, { type: "resume", now: 70000 });
    expect(remaining(resumed, 71000)).toBe(DURATION - 4000);
  });
  it("has reachable land stations and ends at full health only after all fixes", () => {
    expect([START, ...stations].every(canWalk)).toBe(true);
    expect(canWalk({ x: 0, z: 0 })).toBe(false);
    let s = start();
    for (let i = 0; i < 12; i++) {
      s = visit(s, i, 2000 + i * 1000);
      expect(s.phase).toBe(i === 11 ? "restored" : "active");
    }
    expect([s.found, s.fixed, s.score, forestHealth(s)]).toEqual([
      12, 12, 3120, 100,
    ]);
    expect(remaining(s, 900000)).toBeGreaterThan(0);
  });
});
