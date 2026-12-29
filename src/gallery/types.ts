import { shuffled, visitSeed } from "./shuffle";

export interface Photo {
  id: string;
  w: number;
  h: number;
  color: string; // average, shown while the photo loads
  date?: string; // camera clock time, no zone
  camera?: string;
  lens?: string;
  iso?: number;
  aperture?: number;
  shutter?: string;
  focal?: number;
  caption?: string;
  feature?: boolean;
}

export interface Collection {
  slug: string;
  title: string;
  photos: string[];
}

export interface Gallery {
  sort: "newest" | "oldest" | "shuffle" | "manual";
  photos: Photo[];
  collections: Collection[];
}

/** Long edges of the published copies. Matches SIZES in the admin.archish.co repo. */
const SIZES = [480, 960, 1600, 2560];

/** The public address of the bucket the admin publishes to. */
const BASE: string = (import.meta.env.VITE_GALLERY_URL ?? "").replace(/\/+$/, "");

export const imageUrl = (photo: Photo, size: number) =>
  `${BASE}/p/${photo.id}/${size}.webp`;

export function srcSet(photo: Photo) {
  const long = Math.max(photo.w, photo.h);
  return SIZES.map((size) => {
    const width = Math.round((photo.w * Math.min(size, long)) / long);
    return `${imageUrl(photo, size)} ${width}w`;
  }).join(", ");
}

let loading: Promise<Gallery> | undefined;
let loaded: Gallery | null = null;

/** The gallery, if it is already here. */
export const loadedGallery = () => loaded;

/** Asked for once per visit. The home page asks early, so /gallery opens onto photos. */
export function loadGallery(): Promise<Gallery> {
  loading ??= fetchGallery().then(
    (gallery) => (loaded = gallery),
    (error) => {
      loading = undefined;
      throw error;
    }
  );
  return loading;
}

async function fetchGallery(): Promise<Gallery> {
  // Deployed before anywhere to load photos from was set up.
  if (!BASE) return { sort: "newest", photos: [], collections: [] };
  const response = await fetch(`${BASE}/gallery.json`);
  if (!response.ok) throw new Error(`Gallery answered ${response.status}`);
  return response.json();
}

/** The photos of one collection in its own order, or of the whole feed. */
export function photosIn(gallery: Gallery, slug?: string): Photo[] {
  if (slug) {
    const byId = new Map(gallery.photos.map((p) => [p.id, p]));
    const ids = gallery.collections.find((c) => c.slug === slug)?.photos ?? [];
    return ids.flatMap((id) => byId.get(id) ?? []);
  }
  if (gallery.sort === "manual") return gallery.photos;
  if (gallery.sort === "shuffle") return shuffled(gallery.photos, visitSeed());
  const direction = gallery.sort === "newest" ? -1 : 1;
  return [...gallery.photos].sort(
    (a, b) => direction * (a.date ?? "").localeCompare(b.date ?? "")
  );
}

export function formatDate(date?: string, month: "long" | "short" = "long") {
  if (!date) return "";
  return new Date(`${date}Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month,
    day: "numeric",
    timeZone: "UTC",
  });
}

export function exposure(photo: Photo): string[] {
  return [
    photo.focal && `${photo.focal}mm`,
    photo.aperture && `f/${photo.aperture}`,
    photo.shutter,
    photo.iso && `ISO ${photo.iso}`,
  ].filter((part): part is string => Boolean(part));
}

export const altText = (photo: Photo) =>
  photo.caption || (photo.date ? `Photo from ${formatDate(photo.date)}` : "Photo");
