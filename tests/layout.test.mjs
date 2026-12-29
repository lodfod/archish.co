import assert from "node:assert/strict";
import { test } from "node:test";
import { computeLayout } from "../src/gallery/layout.ts";

const SHAPES = [2 / 3, 2 / 3, 3 / 2, 16 / 9, 1, 2 / 3, 3 / 2, 65 / 24, 9 / 16];
const mixed = (n, seed = 1) =>
  Array.from({ length: n }, (_, i) => ({
    aspect: SHAPES[(i * 7 + seed * (i >> 2)) % SHAPES.length],
  }));
const tilesOf = (layout) => layout.blocks.flatMap((b) => b.tiles);

for (const width of [375, 768, 1024, 1440, 2560, 1333.5]) {
  test(`covers every pixel exactly once at ${width}px`, () => {
    const layout = computeLayout(mixed(60), width);
    // Total area equal to the canvas and no tile outside it or overlapping
    // another is the same as there being no gaps.
    const tiles = tilesOf(layout);
    const area = tiles.reduce((s, t) => s + t.w * t.h, 0);
    assert.equal(area, Math.round(width) * layout.height);
    for (const block of layout.blocks) {
      for (const a of block.tiles) {
        assert.ok(a.x >= 0 && a.x + a.w <= Math.round(width));
        assert.ok(a.y >= block.top && a.y + a.h <= block.top + block.height);
        for (const b of block.tiles) {
          if (a === b) continue;
          assert.ok(
            a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y
          );
        }
      }
    }
  });

  test(`keeps true aspect ratios at ${width}px`, () => {
    const items = mixed(60);
    for (const t of tilesOf(computeLayout(items, width))) {
      assert.ok(Math.abs(t.h * items[t.index].aspect - t.w) <= 1 + items[t.index].aspect);
    }
  });
}

test("places every photo once, for any count", () => {
  for (let n = 0; n <= 40; n++) {
    const seen = tilesOf(computeLayout(mixed(n, n), 1200)).map((t) => t.index);
    assert.deepEqual(seen.sort((a, b) => a - b), Array.from({ length: n }, (_, i) => i));
  }
});

test("a lone vertical does not fill the screen", () => {
  const [tile] = tilesOf(computeLayout([{ aspect: 2 / 3 }], 1440));
  assert.ok(tile.h < 600);
});

test("a featured photo is shown larger than it would be otherwise", () => {
  const items = mixed(40);
  const area = (layout) => {
    const t = tilesOf(layout).find((t) => t.index === 14);
    return t.w * t.h;
  };
  const before = area(computeLayout(items, 1440));
  items[14] = { ...items[14], feature: true };
  assert.ok(area(computeLayout(items, 1440)) > before * 1.3);
});

test("missing dimensions do not break a row", () => {
  const items = [{ aspect: NaN }, { aspect: 0 }, { aspect: Infinity }, ...mixed(6)];
  for (const t of tilesOf(computeLayout(items, 1000))) assert.ok(t.w > 0 && t.h > 0);
});

test("ten thousand photos lay out quickly", () => {
  const start = performance.now();
  computeLayout(mixed(10_000), 1440);
  assert.ok(performance.now() - start < 1500);
});
