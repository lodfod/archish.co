import assert from "node:assert/strict";
import { test } from "node:test";
import { shuffled } from "../src/gallery/shuffle.ts";

const photos = Array.from({ length: 93 }, (_, i) => ({ id: (i * 7919).toString(16).padStart(16, "0") }));
const ids = (list) => list.map((p) => p.id);

test("keeps every photo, and its order for the same seed", () => {
  const once = ids(shuffled(photos, 42));
  assert.deepEqual([...once].sort(), ids(photos).sort());
  assert.deepEqual(ids(shuffled(photos, 42)), once);
  assert.deepEqual(ids(shuffled([...photos].reverse(), 42)), once);
});

test("mixes differently for each visit, evenly", () => {
  const firsts = new Set();
  let half = 0;
  for (let seed = 1; seed <= 2000; seed++) {
    const order = ids(shuffled(photos, seed));
    firsts.add(order[0]);
    if (order.indexOf(photos[0].id) < photos.length / 2) half++;
  }
  assert.equal(firsts.size, photos.length);
  assert.ok(half > 850 && half < 1150, `${half} of 2000 in the first half`);
});

test("a new photo doesn't rearrange the others", () => {
  const before = ids(shuffled(photos, 7));
  const after = ids(shuffled([...photos, { id: "new" }], 7)).filter((id) => id !== "new");
  assert.deepEqual(after, before);
});
