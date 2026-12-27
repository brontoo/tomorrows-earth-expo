import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  shift,
  quota,
  total,
  item,
  target,
  route,
  settle,
  recovered,
  passed,
  skip,
  canCorrect,
  correct,
  protocol,
  checks,
  answers,
  hazards,
  rejectTray,
  dirtyBottle,
  beginRecycling,
  selectStation,
  leaveStation,
  setStationRange,
  stationAction,
  advanceStation,
  finishWorkshop,
  completedWorkshop,
  stars,
  earnedStamp,
  clock,
} from "./model.js";
import { stations } from "./workshop.js";

function play({
  practice = false,
  miss = [],
  correctFirst = false,
  unsafeChoice = false,
} = {}) {
  const s = shift(practice, () => 0.42);
  assert.equal(new Set(s.deck).size, total);
  assert.equal(s.deck[0], 0);
  assert.equal(s.deck.filter(id => hazards.includes(id)).length, 2);
  assert.equal(s.deck.filter(id => id === dirtyBottle).length, 1);
  for (const id of s.deck) {
    assert.equal(item(s), id);
    s.phase = "ready";
    if (
      miss.includes(id) ||
      (correctFirst && id === 0) ||
      (unsafeChoice && id === 11)
    ) {
      if (unsafeChoice && id === 11) {
        route(s, target(s));
        assert.equal(s.phase, "scan");
        s.phase = "report";
        assert.equal(protocol(s, 1 - answers[id]), false);
      } else route(s, target(s) === 0 ? 1 : 0);
      assert.equal(s.phase, hazards.includes(id) ? "interlock" : "reject");
      settle(s);
      assert.equal(s.phase, "review");
      if (!(correctFirst && id === 0)) {
        skip(s);
        continue;
      }
      assert.equal(canCorrect(s), true);
      correct(s);
      assert.equal(canCorrect(s), false);
    }
    if (checks[id]) {
      route(s, target(s));
      assert.equal(s.phase, "scan");
      s.phase = "report";
      assert.equal(protocol(s, answers[id]), true);
      s.phase = "ready";
    }
    route(s, target(s));
    assert.equal(s.phase, target(s) === rejectTray ? "divert" : "lift");
    settle(s);
    settle(s);
  }
  assert.equal(s.pos, total);
  assert.equal(s.sorted.length + s.missed.length, total);
  assert.equal(
    s.counts.reduce((sum, n) => sum + n, 0),
    s.sorted.length - Number(s.sorted.includes(dirtyBottle))
  );
  return s;
}
function process(s, { qualityMiss = false } = {}) {
  const preserved = recovered(s);
  beginRecycling(s);
  assert.equal(s.phase, "workshop");
  assert.equal(s.workshop.lines.length, 5);
  assert.equal(selectStation(s, 5), false);
  assert.equal(finishWorkshop(s), false);
  const snapshot = s.workshop.lines.map(v => [v.input, v.source]);
  for (const id of [3, 1, 4, 2, 0]) {
    const station = stations[id];
    assert(selectStation(s, id));
    for (const step of station.steps) {
      if (step.kind === "pick" && qualityMiss) {
        assert.equal(
          stationAction(s, step.options.find(([v]) => v !== step.answer)[0]),
          false
        );
        assert.equal(s.phase, "station");
      }
      if (step.kind === "range") {
        assert.equal(stationAction(s), undefined);
        assert.equal(setStationRange(s, step.max + 1), false);
        assert.equal(setStationRange(s, step.max), true);
      }
      for (let i = 0; i < (step.repeats ?? 1); i++) {
        assert(stationAction(s, step.answer));
        assert.equal(stationAction(s, step.answer), undefined);
        clock(s, 999);
        assert.equal(s.phase, "workMotion");
        advanceStation(s);
      }
    }
    assert.equal(s.workshop.lines[id].status, "done");
    leaveStation(s);
    assert.equal(s.phase, "workshop");
  }
  assert(completedWorkshop(s));
  assert.equal(recovered(s), preserved);
  assert(!earnedStamp(s));
  assert(finishWorkshop(s));
  assert.equal(s.phase, "won");
  return snapshot;
}
const all = play();
assert(passed(all));
assert.equal(stars(all), 1);
assert(!earnedStamp(all));
assert(process(all).every(([, source]) => source === "saved"));
assert.equal(stars(all), 3);
assert(earnedStamp(all));
const badQuality = play();
process(badQuality, { qualityMiss: true });
assert.equal(stars(badQuality), 2);
const sevenNoBottle = play({ miss: [0, 2] });
assert.equal(recovered(sevenNoBottle), quota);
assert(passed(sevenNoBottle));
const partial = process(sevenNoBottle);
assert.deepEqual(partial[0], [0, "sample"]);
assert.deepEqual(partial[2], [2, "sample"]);
assert.equal(recovered(sevenNoBottle), quota);
assert(!sevenNoBottle.sorted.includes(0));
assert.equal(stars(sevenNoBottle), 2);
assert(earnedStamp(sevenNoBottle));
const six = play({ miss: [0, 2, 3] });
assert.equal(recovered(six), quota - 1);
assert(!passed(six));
const below = process(six);
assert.deepEqual(below[0], [0, "sample"]);
assert.deepEqual(below[3], [3, "sample"]);
assert(!earnedStamp(six));
const badHazard = play({ unsafeChoice: true });
assert.equal(recovered(badHazard), 8);
assert(!passed(badHazard));
process(badHazard);
assert(!earnedStamp(badHazard));
assert.equal(stars(badHazard), 0);
const practice = play({ practice: true, correctFirst: true });
assert.equal(recovered(practice), total);
process(practice);
assert(!earnedStamp(practice));
assert.equal(stars(practice), 0);
const twice = shift(true);
twice.phase = "ready";
route(twice, 1);
settle(twice);
correct(twice);
route(twice, 1);
settle(twice);
assert(!canCorrect(twice));
skip(twice);
assert.equal(twice.pos, 1);
assert.equal(recovered(twice), 0);
const timeout = shift();
const t = timeout.time;
clock(timeout, t);
assert.equal(timeout.time, t);
timeout.phase = "ready";
clock(timeout, t);
assert.equal(timeout.phase, "expired");
assert(process(timeout).every(([, source]) => source === "sample"));
assert(!earnedStamp(timeout));
const replay = shift();
assert.equal(replay.pos, 0);
assert.equal(replay.workshop, null);
assert.equal(replay.time, t);
const paperLid = play({ miss: [14] });
assert.deepEqual(process(paperLid)[1], [12, "saved"]);
// Build preflight: build.js joins style.css and rich.css into one <style> block.
// An unterminated comment in either file comments out the other one and every
// rule after it, which is how the workshop screens once shipped unstyled.
const cssInputs = ["style.css", "rich.css"];
const requiredRules = [
  ".pet-shell", ".pet-head", ".pet-scene", ".pet-console", ".pet-actions",
  ".pet-steps", ".lab-tile", ".lab-card-art", ".lab-shelf",
];
const stripCss = css => css.replace(/\/\*[\s\S]*?\*\//g, "");
for (const file of cssInputs) {
  const css = readFileSync(file, "utf8");
  const open = (css.match(/\/\*/g) || []).length,
    close = (css.match(/\*\//g) || []).length;
  assert.equal(
    open,
    close,
    `${file} has ${open} "/*" and ${close} "*/": an unterminated block comment would swallow the stylesheet concatenated after it`
  );
}
const built = readFileSync(
  "../../client/public/games/sharjah-waste-warriors/index.html",
  "utf8"
);
const styleBlock = built.match(/<style[^>]*>([\s\S]*?)<\/style>/);
assert(styleBlock, "the built page has a <style> block");
const builtCss = stripCss(styleBlock[1]);
const lost = requiredRules.filter(sel => !builtCss.includes(sel));
assert.deepEqual(lost, [], "the built page keeps the workshop and menu rules: " + lost.join(", "));
assert.equal(
  (builtCss.match(/--ww-phase/g) || []).length > 0,
  true,
  "the built page keeps the workshop scene rules"
);

console.log(
  "PASS: deck, perfect and lower stars, quota boundary, both hazards, sample sources, all five stations, controls and quality retries, practice correction limit, timeout, demo, replay and stamp gating; CSS preflight (balanced comments per stylesheet, workshop and menu rules survive the build)"
);
