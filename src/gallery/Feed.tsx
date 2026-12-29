import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { computeLayout, Tile } from "./layout";
import { altText, Photo, srcSet, imageUrl } from "./types";

/** Thickness of the line that runs around a photo under the mouse, with its edge. */
const LINE = 4;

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
}: {
  photo: Photo;
  tile: Tile;
  onOpen: (photo: Photo) => void;
}) {
  const [loaded, setLoaded] = useState(() => seen.has(photo.id));
  // The first screenful appears in a sweep from the top left; later ones at once.
  const [delay] = useState(() =>
    window.scrollY < 10 ? Math.min(450, (tile.x + tile.y) * 0.25) : 0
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
      className="absolute block cursor-zoom-in overflow-hidden focus-visible:z-10 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-orange-500"
      style={{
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
        style={{ transitionDelay: `${loaded ? delay : 0}ms, 0ms` }}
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
