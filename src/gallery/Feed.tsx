import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { computeLayout, Tile } from "./layout";
import { altText, Photo, srcSet, imageUrl } from "./types";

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
  const [loaded, setLoaded] = useState(false);
  const image = useRef<HTMLImageElement>(null);
  // Already cached: show it at once rather than fading it in again.
  useEffect(() => {
    if (image.current?.complete && image.current.naturalWidth) setLoaded(true);
  }, []);

  return (
    <button
      type="button"
      onClick={() => onOpen(photo)}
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
        className={`h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </button>
  );
});
