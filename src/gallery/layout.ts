/**
 * Gapless layout: every photo at its true aspect ratio, no gutters, no crops.
 *
 * Photos are taken in order and cut into full-width blocks. A block is either a
 * plain row, or a mosaic: one large photo beside two stacked rows. Both can be
 * solved exactly, because aspect ratios compose. Side by side they add; stacked,
 * their reciprocals add. So any arrangement has one height at which it fills
 * the width perfectly.
 *
 * What is left is choosing the arrangements whose heights look good, which is
 * a shortest path over "photos placed so far".
 */

export interface LayoutItem {
  aspect: number; // width / height
  feature?: boolean; // ask for this one to be shown large
}

export interface Tile {
  index: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Block {
  top: number;
  height: number;
  tiles: Tile[];
}

export interface Layout {
  blocks: Block[];
  height: number;
}

type Node =
  | { kind: "photo"; index: number; aspect: number }
  | { kind: "row" | "column"; children: Node[]; aspect: number };

interface Candidate {
  count: number;
  node: Node;
  cost: number;
  mosaic: "none" | "left" | "right"; // side the large photo sits on
  loose?: boolean; // last row, left short of the full width
}

const NARROW = 640;
const MOSAIC_SCALE = 1.9; // a mosaic's height, relative to a row's
const OVERSIZE = 100; // cost that only loses to having no other choice
const MAX_SPACING = 4; // rows since the last mosaic, counted up to here

const row = (children: Node[]): Node => ({
  kind: "row",
  children,
  aspect: children.reduce((sum, c) => sum + c.aspect, 0),
});

const column = (children: Node[]): Node => ({
  kind: "column",
  children,
  aspect: 1 / children.reduce((sum, c) => sum + 1 / c.aspect, 0),
});

/** Squared log-ratio: twice as tall is as bad as half as tall. */
const off = (height: number, ideal: number) => Math.log(height / ideal) ** 2;

/** Fixed per position, so the feed is varied but never reshuffles itself. */
const jitter = (i: number) => {
  const v = Math.sin((i + 1) * 12.9898) * 43758.5453;
  return (v - Math.floor(v)) * 0.12;
};

export function computeLayout(items: LayoutItem[], width: number): Layout {
  // Whole pixels, or edges that should coincide can round apart.
  width = Math.round(width);
  if (!items.length || width <= 0) return { blocks: [], height: 0 };

  const narrow = width < NARROW;
  const target = narrow ? width * 0.7 : Math.min(520, Math.max(260, width * 0.27));
  const tallest = narrow ? width * 1.6 : width * 0.7;
  const n = items.length;

  const leaves: Node[] = items.map((item, index) => ({
    kind: "photo",
    index,
    // Guard against missing dimensions, which would collapse a whole row.
    aspect: item.aspect > 0 && Number.isFinite(item.aspect) ? item.aspect : 1.5,
  }));

  function candidates(i: number): Candidate[] {
    const found: Candidate[] = [];
    const tooTall = (h: number) => (h > tallest ? OVERSIZE * (h / tallest) : 0);

    for (let count = 1; i + count <= n; count++) {
      const node = row(leaves.slice(i, i + count));
      const height = width / node.aspect;
      if (count > 1 && height < target * 0.55) break;
      const featured = items.slice(i, i + count).filter((x) => x.feature).length;
      const cost =
        featured && count === 1
          ? 0
          : off(height, target) * count + (narrow ? 0 : featured * 2);
      found.push({ count, node, cost: cost + tooTall(height), mosaic: "none" });
    }

    if (!narrow) {
      for (let a = 1; a <= 3; a++) {
        for (let b = 1; b <= 3; b++) {
          const count = 1 + a + b;
          if (i + count > n) continue;
          for (const mosaic of ["left", "right"] as const) {
            const big = mosaic === "left" ? i : i + count - 1;
            const start = mosaic === "left" ? i + 1 : i;
            const upper = row(leaves.slice(start, start + a));
            const lower = row(leaves.slice(start + a, start + a + b));
            const stack = column([upper, lower]);
            const node = row(
              mosaic === "left" ? [leaves[big], stack] : [stack, leaves[big]]
            );
            const height = width / node.aspect;
            const stackWidth = height * stack.aspect;
            const featured = items
              .slice(i, i + count)
              .filter((x, k) => x.feature && i + k !== big).length;
            const cost =
              off(height, target * MOSAIC_SCALE) * 2 +
              off(stackWidth / upper.aspect, target) * a +
              off(stackWidth / lower.aspect, target) * b +
              featured * 2 -
              (items[big].feature ? 1 : 0) +
              jitter(big);
            found.push({ count, node, cost: cost + tooTall(height), mosaic });
          }
        }
      }
    }

    // Too few photos left to fill the width without becoming enormous.
    const rest = row(leaves.slice(i));
    if (rest.aspect * target < width) {
      found.push({ count: n - i, node: rest, cost: 4, mosaic: "none", loose: true });
    }
    return found;
  }

  // Shortest path. State is the position, plus how long ago the last mosaic was
  // and which side it was on, so they stay occasional and alternate.
  const states = (MAX_SPACING + 1) * 2;
  const best = new Float64Array((n + 1) * states).fill(Infinity);
  const from: ({ state: number; at: number; pick: Candidate } | undefined)[] = [];
  best[2 * 2] = 0; // begin as if a mosaic were a couple of rows back

  for (let i = 0; i < n; i++) {
    const options = candidates(i);
    for (let state = 0; state < states; state++) {
      const soFar = best[i * states + state];
      if (soFar === Infinity) continue;
      const spacing = state >> 1;
      const side = state & 1;
      for (const pick of options) {
        let cost = pick.cost;
        let next: number;
        if (pick.mosaic === "none") {
          cost += spacing >= 3 ? 0.35 : 0;
          next = Math.min(MAX_SPACING, spacing + 1) * 2 + side;
        } else {
          const pickSide = pick.mosaic === "left" ? 0 : 1;
          cost += spacing === 0 ? 1.2 : spacing === 1 ? 0.4 : 0;
          cost += pickSide === side ? 0.25 : 0;
          next = pickSide;
        }
        const to = (i + pick.count) * states + next;
        if (soFar + cost < best[to]) {
          best[to] = soFar + cost;
          from[to] = { state, at: i, pick };
        }
      }
    }
  }

  let state = 0;
  for (let s = 1; s < states; s++) {
    if (best[n * states + s] < best[n * states + state]) state = s;
  }
  const picks: Candidate[] = [];
  for (let at = n; at > 0; ) {
    const step = from[at * states + state]!;
    picks.push(step.pick);
    at = step.at;
    state = step.state;
  }
  picks.reverse();

  let y = 0;
  const blocks = picks.map((pick) => {
    const height = pick.loose ? target : width / pick.node.aspect;
    const tiles: Tile[] = [];
    place(pick.node, 0, y, height, tiles);
    const top = Math.round(y);
    y += height;
    return { top, height: Math.round(y) - top, tiles };
  });
  return { blocks, height: Math.round(y) };
}

/**
 * Edges are rounded, not sizes. Neighbours share an edge, so they round to the
 * same pixel and no hairline can open between them.
 */
function place(node: Node, x: number, y: number, height: number, out: Tile[]) {
  if (node.kind === "photo") {
    const left = Math.round(x);
    const top = Math.round(y);
    out.push({
      index: node.index,
      x: left,
      y: top,
      w: Math.round(x + height * node.aspect) - left,
      h: Math.round(y + height) - top,
    });
  } else if (node.kind === "row") {
    for (const child of node.children) {
      place(child, x, y, height, out);
      x += height * child.aspect;
    }
  } else {
    const width = height * node.aspect;
    for (const child of node.children) {
      place(child, x, y, width / child.aspect, out);
      y += width / child.aspect;
    }
  }
}
