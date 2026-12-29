import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { opening } from "../Travel";
import { computeLayout, Tile } from "./layout";
import { altText, Photo, srcSet, imageUrl } from "./types";

/** Roughly the height of the header above the feed. */
const FEED_TOP = 104;

/** Thickness of the line that runs around a photo under the mouse, with its edge. */
const LINE = 4;

/**
 * How long a photo in the first screenful waits before it appears. They spread
 * from where /gallery opened, as the page brightens; or, when this is the
 * first page of the visit, from the top left.
 */
function entranceDelay(tile: Tile, feedTop: number) {
  const x = tile.x + tile.w / 2;
  const y = tile.y + tile.h / 2 + feedTop;
  const since = opening ? performance.now() - opening.at : Infinity;
  if (!opening || since > 1000) return Math.min(500, Math.hypot(x, y) * 0.3);
  const far = Math.hypot(x - opening.x, y - opening.y) / opening.reach;
  return Math.max(0, 150 + 450 * far - since);
}

/** Photos that have appeared once don't make an entrance again. */
const seen = new Set<string>();

interface Props {
  photos: Photo[];
  onOpen: (photo: Photo) => void;
}

/**
 * The endless feed. Positions for every photo are worked out up front, which is
 * cheap; only the blocks near the screen are ever in the page.
 */
export default function Feed({ photos, onOpen }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const [mounted] = useState(() => performance.now());
  const [width, setWidth] = useState(0);
  const [range, setRange] = useState<[number, number]>([0, 0]);

  useLayoutEffect(() => {
    const element = container.current!;
    const measure = () => setWidth(element.getBoundingClientRect().width);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const { blocks, height } = useMemo(
    () =>
      computeLayout(
        photos.map((p) => ({ aspect: p.w / p.h, feature: p.feature })),
        width
      ),
    [photos, width]
  );

  useLayoutEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = -container.current!.getBoundingClientRect().top;
      const screen = window.innerHeight;
      // More ahead than behind: people mostly scroll down.
      let first = 0;
      while (first < blocks.length && blocks[first].top + blocks[first].height <= top - screen) first++;
      let last = first;
      while (last < blocks.length && blocks[last].top < top + screen * 2.5) last++;
      setRange((old) =>
        old[0] === first && old[1] === last ? old : [first, last]
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [blocks]);

  return (
    <div ref={container} className="relative w-full overflow-hidden" style={{ height }}>
      {blocks.slice(...range).flatMap((block) =>
        block.tiles.map((tile) => (
          <FeedTile
            key={photos[tile.index].id}
            photo={photos[tile.index]}
            tile={tile}
            onOpen={onOpen}
            feedMounted={mounted}
          />
        ))
      )}
    </div>
  );
}

const FeedTile = memo(function FeedTile({
  photo,
  tile,
  onOpen,
  feedMounted,
}: {
  photo: Photo;
  tile: Tile;
  onOpen: (photo: Photo) => void;
  feedMounted: number;
}) {
  const [loaded, setLoaded] = useState(() => seen.has(photo.id));
  // Only the first screenful makes an entrance; later ones are just there.
  const [delay] = useState(() =>
    performance.now() - feedMounted < 300 && window.scrollY < 10 && tile.y < window.innerHeight
      ? entranceDelay(tile, FEED_TOP)
      : null
  );
  useEffect(() => {
    if (loaded) seen.add(photo.id);
  }, [loaded, photo.id]);
  const image = useRef<HTMLImageElement>(null);
  // It can finish loading before React is listening.
  useEffect(() => {
    if (image.current?.complete && image.current.naturalWidth) setLoaded(true);
  }, []);

  return (
    <button
      type="button"
      onClick={() => onOpen(photo)}
      data-photo={photo.id}
      aria-label={`Open: ${altText(photo)}`}
      className={`${delay === null ? "" : "develop"} absolute block cursor-zoom-in overflow-hidden focus-visible:z-10 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-orange-500`}
      style={{
        ["--wait" as string]: `${delay ?? 0}ms`,
        left: tile.x,
        top: tile.y,
        // One pixel under the neighbours: at a zoom like 110%, edges that only
        // touch are blurred apart, and the page shows through as a hairline.
        width: tile.w + 1,
        height: tile.h + 1,
        backgroundColor: photo.color,
      }}
    >
      <img
        ref={image}
        src={imageUrl(photo, 960)}
        srcSet={srcSet(photo)}
        sizes={`${tile.w}px`}
        alt={altText(photo)}
        decoding="async"
        draggable={false}
        onLoad={() => setLoaded(true)}
        className={`tile h-full w-full object-cover ${loaded ? "" : "waiting"}`}
      />
      <svg aria-hidden className="trace">
        {["edge", "line"].map((part) => (
          <rect
            key={part}
            className={part}
            x={LINE / 2}
            y={LINE / 2}
            width={tile.w - LINE}
            height={tile.h - LINE}
            pathLength={1}
          />
        ))}
      </svg>
    </button>
  );
});
