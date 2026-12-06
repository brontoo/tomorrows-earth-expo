import { describe, expect, it } from "vitest";
import {
  canMove,
  ecology,
  flow,
  future,
  initial,
  mission,
  outcomes,
  remaining,
  responseDone,
  target,
  waste,
  type Board,
  type Command,
  type Tool,
} from "../client/src/components/experiments/restoration/mission";

const board: Board = {
  1: { part: "settle", turn: 0 },
  2: { part: "elbow", turn: 0 },
  6: { part: "filter", turn: 1 },
  10: { part: "elbow-left", turn: 1 },
};

function player() {
  let now = 1000;
  let state = mission(initial(), { type: "begin", now });
  function act(
    id: string,
    verb = "interact",
    args: Partial<Extract<Command, { type: "act" }>> = {}
  ) {
    state = mission(state, {
      type: "act",
      now,
      id,
      pos: target(id)!,
      verb,
      ...args,
    });
  }
  return {
    get state() {
      return state;
    },
    get now() {
      return now;
    },
    wait(ms: number) {
      now += ms;
      state = mission(state, { type: "tick", now });
    },
    tool(tool: Tool) {
      state = mission(state, { type: "choose", now, tool });
    },
    act,
  };
}

describe("restoration mission simulation", () => {
  it("keeps the duration across pause and expires only after active time", () => {
    let state = initial(20);
    expect(remaining(state, 99999999)).toBe(1200000);
    state = mission(state, { type: "begin", now: 5000 });
    state = mission(state, { type: "pause", now: 15000 });
    expect(remaining(state, 99999999)).toBe(1190000);
    state = mission(state, { type: "resume", now: 100000 });
    expect(remaining(state, 101000)).toBe(1189000);
    state = mission(state, { type: "tick", now: 1290000 });
    expect(state.ended).toBe("time");
    expect(mission(state, { type: "resume", now: 1300000 })).toBe(state);
  });

  it("checks proximity, tool, carrier limit and sorting without removing runoff pressure", () => {
    const p = player();
    p.act("station");
    p.act("bottle", "interact", { pos: { x: 20, z: 20 } });
    expect(p.state.bag).toHaveLength(0);
    p.act("glass");
    expect(p.state.disturbed).toBe(1);
    p.act("bottle");
    p.act("sort", "metal", { value: "bottle" });
    expect(p.state.bag).toEqual(["bottle"]);
    p.act("sort", "plastic", { value: "bottle" });
    expect(ecology(p.state, p.now).litter).toBe(6);
    p.act("sort", "haul");
    expect(ecology(p.state, p.now)).toMatchObject({
      litter: 5,
      water: 34,
      tidal: 24,
    });
  });

  it("rejects broken flow, reversed components, unattached components and wrong treatment order", () => {
    expect(flow(board)).toEqual([1, 2, 6, 10]);
    expect(flow({ ...board, 10: undefined })).toBeNull();
    expect(flow({ ...board, 6: { part: "filter", turn: 3 } })).toBeNull();
    expect(flow({ ...board, 7: { part: "straight", turn: 0 } })).toBeNull();
    expect(
      flow({
        ...board,
        1: { part: "filter", turn: 0 },
        6: { part: "settle", turn: 1 },
      })
    ).toBeNull();
  });

  it("enforces foot and boat boundaries and the blocked section", () => {
    expect(canMove({ x: 0, z: 0 }, false, false)).toBe(false);
    expect(canMove({ x: 0, z: 1.2 }, false, false)).toBe(true);
    expect(canMove({ x: 0, z: -11 }, true, false)).toBe(false);
    expect(canMove({ x: 0, z: -11 }, true, true)).toBe(true);
    expect(canMove({ x: -9.9, z: -10.1 }, false, true)).toBe(false);
    expect(canMove({ x: 20, z: 5 }, false, true)).toBe(false);
  });

  it("makes all five objectives achievable in one session with measured consequences", () => {
    const p = player();
    p.act("station");
    p.tool("kit");
    p.act("sample");
    p.act("intake");
    expect(p.state.baselineWater).toBe(34);
    p.tool("wrench");
    p.act("blockage");
    expect(ecology(p.state, p.now)).toMatchObject({ tidal: 84, water: 47 });
    for (const [cell, tile] of Object.entries(board))
      p.act("pipe", "pipe-place", { cell: Number(cell), ...tile });
    p.act("pipe", "pipe-test");
    expect(p.state.tested).toBe(true);
    p.tool("kit");
    p.act("sample");
    expect(p.state.followupWater).toBe(84);
    for (const id of ["plot-c", "plot-d"]) {
      p.act(id, "survey");
      p.act(id, "exclude");
    }
    p.act("plot-a", "nutrient");
    p.act("plot-a", "nutrient-decision", { value: "withhold" });
    p.act("nursery", "load");
    p.act("nursery", "load");
    for (const id of ["plot-a", "plot-b"]) {
      p.tool("kit");
      p.act(id, "survey");
      p.tool("spade");
      p.act(id, "prepare");
      p.act(id, "plant");
      p.act(id, "protect");
      p.tool("kit");
      p.act(id, "monitor");
    }
    p.tool("radio");
    p.act("wildlife", "buffer");
    p.act("wildlife", "report");
    expect(responseDone(p.state, p.now)).toBe(false);
    p.wait(15000);
    expect(responseDone(p.state, p.now)).toBe(true);
    for (const group of [waste.slice(0, 3), waste.slice(3)]) {
      for (const item of group) {
        if (Boolean(item.afloat) !== p.state.boat) p.act("dock");
        p.tool(item.tool);
        p.act(item.id);
      }
      if (p.state.boat) p.act("dock");
      for (const item of group)
        p.act("sort", item.category, { value: item.id });
      p.act("sort", "haul");
    }
    p.act("review", "evidence", { value: "both" });
    expect(outcomes(p.state, p.now)).toMatchObject({
      complete: true,
      score: 100,
    });
    expect(future(p.state, p.now, 36).habitat).toBeGreaterThan(
      future(p.state, p.now, 6).habitat
    );
    p.act("review", "submit");
    expect(p.state.ended).toBe("submitted");
  });
});
