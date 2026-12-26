import assert from "node:assert/strict";
import {
  item,
  shift,
  clock,
  materials,
  answers,
  next,
  recovered,
  finish,
  stars,
  protocol,
  route,
  settle,
  target,
  quota,
  products,
} from "./model.js";
let s = shift();
clock(s, 900);
assert.equal(s.time, 105);
s.phase = "ready";
clock(s, 106);
assert.equal(s.phase, "expired");
assert.equal(stars(s), 0);
s = shift(true);
s.phase = "ready";
clock(s, 900);
assert.equal(s.time, 105);
let tested = new Set();
for (let z = 0; z < 240; z++) {
  const mistakes = z % 5;
  s = shift();
  assert.equal(new Set(s.deck).size, 15);
  for (let pos = 0; pos < 15; pos++) {
    const id = item(s),
      good = target(s);
    assert.equal(s.phase, "feed");
    s.phase = "ready";
    if (Object.hasOwn(answers, id)) {
      route(s, good);
      assert.equal(s.phase, "scan");
      s.phase = "report";
      if (z % 2) {
        assert.equal(protocol(s, 1 - answers[id]), false);
        assert(!s.cleared);
      }
      assert(protocol(s, answers[id]));
      s.phase = "ready";
      if (good === 5 && z % 2) {
        route(s, 0);
        assert.equal(s.phase, "interlock");
        assert.equal(s.pos, pos);
        s.phase = "ready";
      }
    }
    route(s, pos < mistakes ? (good + 1) % 5 : good);
    assert.equal(s.phase, pos < mistakes ? "reject" : "lift");
    settle(s);
    settle(s);
    assert.equal(s.pos, pos + 1);
    if (s.phase === "review") s.phase = next(s);
  }
  assert.equal(s.counts[5], 2);
  assert.equal(recovered(s), 15 - mistakes);
  if (recovered(s) < quota) {
    assert.equal(s.phase, "short");
    assert(!stars(s));
  } else {
    assert.equal(s.phase, "process");
    assert(products[s.product]);
    assert(s.counts[s.product] >= 2);
    tested.add(s.product);
    s.phase = "press";
    finish(s);
    assert.equal(stars(s), 1 + Number(!mistakes) + Number(!(z % 2)));
  }
}
assert.equal(tested.size, 5);
console.log(
  "240 shuffled shifts, all five products, rejection, safety, scoring, timeouts and practice passed."
);
