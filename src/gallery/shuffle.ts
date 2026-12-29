/**
 * The same seed always gives the same order, and each photo's place depends only on
 * its own id, so publishing more photos doesn't rearrange the ones already there.
 */
export function shuffled<T extends { id: string }>(items: T[], seed: number): T[] {
  return items
    .map((item) => ({ item, rank: hash(item.id, seed) }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ item }) => item);
}

function hash(text: string, seed: number) {
  let h = seed | 0;
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 0x9e3779b1);
    h ^= h >>> 15;
  }
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}

let seed: number | undefined;

/** One per visit: it lasts through reloads, until the tab is closed. */
export function visitSeed(): number {
  if (seed !== undefined) return seed;
  try {
    const kept = Number(sessionStorage.getItem("shuffle"));
    seed = kept || Math.ceil(Math.random() * 2 ** 31);
    sessionStorage.setItem("shuffle", String(seed));
  } catch {
    seed ??= Math.ceil(Math.random() * 2 ** 31); // storage is turned off
  }
  return seed;
}
