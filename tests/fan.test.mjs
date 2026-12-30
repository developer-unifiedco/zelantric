import { test } from "node:test";
import assert from "node:assert/strict";
import { MathUtils } from "three";
import { advance, createMotion, prints, wheelSlot } from "../.next/test/fan.js";

function near(actual, expected, tolerance = 1e-8) {
  assert.ok(Math.abs(actual - expected) < tolerance, `${actual} ≠ ${expected}`);
}

for (const mobile of [false, true]) {
  test(`${mobile ? "mobile" : "desktop"} wheel enters with a stagger, then loops`, () => {
    const state = createMotion();
    const visible = () => prints.map((_, i) => wheelSlot(i, state, mobile)).filter(Boolean);
    const count = mobile ? 9 : 16;
    const starts = visible();
    assert.equal(starts.length, count);
    const degrees = card => MathUtils.radToDeg(card.angle);
    advance(state, 0.059, 0, -1);
    assert.ok(degrees(visible()[0]) < 10);
    near(degrees(visible()[1]), degrees(starts[1]));
    advance(state, 0.002, 0, -1);
    assert.ok(degrees(visible()[1]) < degrees(starts[1]));
    advance(state, 2.939, 0, -1);
    const settled = visible();
    starts.forEach((card, i) => near(degrees(card) - degrees(settled[i]), 60));
    // The exposed spines follow the diagonal curve in the 660 × 410 reference.
    near(settled[0].x * 410 + 396, (11 + 260) / 2);
    near((1 - settled[0].y) * 410, (99 + 268) / 2);
    near(settled.at(-1).x * 410 + 396, (770 + 476) / 2);
    near((1 - settled.at(-1).y) * 410, (311 + 328) / 2);
    near(state.drift, 0);
    advance(state, 1, 0, -1);
    near(state.drift, 1.5);
    assert.ok(visible()[0].x > settled[0].x);
    const step = 120 / (count - 1);
    advance(state, step * prints.length / 1.5 - 1, 0, -1);
    assert.deepEqual(visible(), settled);
  });
}

test("one damping pass, independent of refresh rate, with reversible scroll and lean", () => {
  for (const fps of [30, 60, 120]) {
    const state = createMotion();
    for (let i = 0; i < fps; i++) advance(state, 1 / fps, 1, 5);
    near(state.turn, 60 * (1 - Math.exp(-4)));
    near(state.lifts[5], 1 - Math.exp(-4));
    assert.ok(state.lean > 0);
    advance(state, 1 / fps, 0, -1);
    assert.ok(state.lean < 0);
    advance(state, 5, 0, -1);
    near(state.turn, 0, 0.00001);
    near(state.lifts[5], 0);
    near(state.lean, 0);
  }
});
