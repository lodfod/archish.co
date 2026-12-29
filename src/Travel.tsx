import { ReactNode, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Location, Routes, useLocation } from "react-router-dom";

type Trip = "page" | "gallery" | "bio" | "build" | "leave" | "collection" | "photo";

const inGallery = (path: string) => /^\/gallery(\/|$)/.test(path);
const openPhoto = (location: Location) => new URLSearchParams(location.search).get("photo");

function tripBetween(from: Location, to: Location): Trip | null {
  if (from.pathname === to.pathname) {
    // From one open photo to the next is the viewer's own business.
    return Boolean(openPhoto(from)) !== Boolean(openPhoto(to)) ? "photo" : null;
  }
  if (/^\/(blog|make)(\/|$)/.test(from.pathname)) return null; // only redirects
  if (inGallery(from.pathname) && inGallery(to.pathname)) return "collection";
  if (inGallery(to.pathname)) return "gallery";
  if (inGallery(from.pathname)) return "leave";
  if (to.pathname === "/general") return "bio";
  if (to.pathname === "/build") return "build";
  if (from.pathname === "/general" || from.pathname === "/build") return "leave";
  return "page";
}

/** Where and when /gallery last opened. The feed's photos appear outwards from there. */
export let opening: { x: number; y: number; reach: number; at: number } | null = null;

/** A page opens outwards from its figure on the home page: say where that is, and how far to go. */
function aimAtDoor(trip: "gallery" | "bio" | "build") {
  const { style } = document.documentElement;
  const door = document.querySelector(`[data-door=${trip}]`)?.getBoundingClientRect();
  const x = door ? door.left + door.width / 2 : window.innerWidth / 2;
  const y = door ? door.top + door.height / 2 : window.innerHeight / 2;
  const reach = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );
  style.setProperty("--x", `${x}px`);
  style.setProperty("--y", `${y}px`);
  style.setProperty("--reach", `${reach}px`);
  return { x, y, reach };
}

/** The photo's place in the feed, if that is on screen. */
function tileOf(id: string | null) {
  const tile = id && document.querySelector<HTMLElement>(`[data-photo="${CSS.escape(id)}"]`);
  if (!tile) return null;
  const { top, bottom } = tile.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight ? tile : null;
}

const name = (tile: HTMLElement | null, value: string) =>
  tile?.style.setProperty("view-transition-name", value);

/**
 * <Routes>, with the change from one place to the next animated by the browser's
 * view transitions. It watches the address rather than clicks, so that Back and
 * Forward move too. The looks are in index.css, under each data-travel.
 */
export default function Travel({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const latest = useRef(shown);
  // Swiping back on a phone: the browser has animated that itself.
  const swiped = useRef(false);

  useLayoutEffect(() => {
    const onPop = (event: PopStateEvent) => {
      swiped.current = Boolean(
        (event as PopStateEvent & { hasUAVisualTransition?: boolean }).hasUAVisualTransition
      );
    };
    window.addEventListener("popstate", onPop, { capture: true });
    return () => window.removeEventListener("popstate", onPop, { capture: true });
  }, []);

  useLayoutEffect(() => {
    const from = latest.current;
    if (from === location) return;
    latest.current = location;
    const trip = tripBetween(from, location);
    const skip =
      swiped.current ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    swiped.current = false;
    if (!trip || skip) {
      setShown(location);
      return;
    }

    const root = document.documentElement;
    root.style.setProperty("--before", getComputedStyle(root).backgroundColor);
    root.dataset.travel = trip;
    const door = trip === "gallery" || trip === "bio" || trip === "build" ? aimAtDoor(trip) : null;
    // Exactly one element may be "the photo" at a time: the tile, or the viewer.
    let tile = trip === "photo" ? tileOf(openPhoto(location)) : null;
    name(tile, "photo");

    const transition = document.startViewTransition(() => {
      name(tile, "");
      if (door && trip === "gallery") opening = { ...door, at: performance.now() };
      flushSync(() => setShown(location));
      tile = trip === "photo" && !openPhoto(location) ? tileOf(openPhoto(from)) : null;
      name(tile, "photo");
    });
    transition.ready.catch(() => {}); // overtaken by the next one
    transition.finished.finally(() => {
      name(tile, "");
    });
  }, [location]);

  return <Routes location={shown}>{children}</Routes>;
}
