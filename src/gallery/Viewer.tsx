import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { altText, exposure, formatDate, imageUrl, Photo, srcSet } from "./types";

interface Props {
  photo: Photo;
  previous?: Photo;
  next?: Photo;
  onShow: (photo: Photo) => void;
  onClose: () => void;
}

const SWIPE = 50;

/** One photo, large, with whatever is known about it. */
export default function Viewer({ photo, previous, next, onShow, onClose }: Props) {
  // Which side the photo came in from: the one it was next to.
  const [step, setStep] = useState({ id: photo.id, from: 0 });
  if (step.id !== photo.id) {
    const back = next?.id === step.id;
    setStep({ id: photo.id, from: back ? -1 : 1 });
  }

  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  // A native modal dialog: focus stays inside it, and returns after. A layout
  // effect, because it has to be closed while still in the page for that.
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
      element.close();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" && previous) onShow(previous);
      if (event.key === "ArrowRight" && next) onShow(next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previous, next, onShow]);

  const ratio = photo.w / photo.h;
  const sizes = `min(100vw, calc(86vh * ${ratio.toFixed(3)}))`;
  const gear = [photo.camera, photo.lens].filter(Boolean);

  return (
    <dialog
      ref={dialog}
      aria-label={altText(photo)}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onTouchStart={(e) => {
        const { clientX: x, clientY: y } = e.touches[0];
        touch.current = e.touches.length === 1 ? { x, y } : null;
      }}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) < SWIPE || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        const to = dx > 0 ? previous : next;
        if (to) onShow(to);
      }}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-white p-0 text-neutral-900 backdrop:bg-white"
    >
      <div className="flex h-full flex-col">
        <div
          className="relative min-h-0 flex-1 cursor-zoom-out px-0 pt-12 sm:px-16 sm:pt-10"
          onClick={onClose}
        >
          <div className="viewer-room">
          <div
            className="viewer-photo"
            style={{ "--ratio": ratio } as React.CSSProperties}
          >
          <img
            key={photo.id}
            src={imageUrl(photo, 1600)}
            srcSet={srcSet(photo)}
            sizes={sizes}
            alt={altText(photo)}
            draggable={false}
            className={`h-full w-full object-contain ${step.from ? "step" : ""}`}
            style={{
              ["--from" as string]: step.from,
              // The feed's copy is already here; show it until the large one is.
              background: `center / contain no-repeat url(${imageUrl(photo, 960)})`,
            }}
          />
          </div>
          </div>
        </div>

        <div className="rise flex min-h-[5.5rem] flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-end sm:gap-10 sm:px-16 sm:py-6">
          <p className="max-w-prose whitespace-pre-line font-rasa text-xl leading-snug">
            {photo.caption}
          </p>
          <div className="shrink-0 font-dm text-xs leading-relaxed text-neutral-500 sm:text-right">
            {photo.date && (
              <time dateTime={photo.date} className="block text-neutral-900">
                {formatDate(photo.date)}
              </time>
            )}
            {gear.length > 0 && <div>{gear.join(", ")}</div>}
            <div className="flex gap-x-2.5 tabular-nums sm:justify-end">
              {exposure(photo).map((part) => (
                <span key={part}>{part}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ViewerButton label="Close" onClick={onClose} className="right-3 top-2">
        <XMarkIcon className="h-6 w-6" />
      </ViewerButton>
      {previous && (
        <ViewerButton
          label="Previous photo"
          onClick={() => onShow(previous)}
          className="left-3 top-1/2 hidden sm:block"
        >
          <ChevronLeftIcon className="h-6 w-6" />
        </ViewerButton>
      )}
      {next && (
        <ViewerButton
          label="Next photo"
          onClick={() => onShow(next)}
          className="right-3 top-1/2 hidden sm:block"
        >
          <ChevronRightIcon className="h-6 w-6" />
        </ViewerButton>
      )}

      {[previous, next].map(
        (near) =>
          near && (
            <img key={near.id} hidden alt="" src={imageUrl(near, 1600)} srcSet={srcSet(near)} sizes={sizes} />
          )
      )}
    </dialog>
  );
}

function ViewerButton({
  label,
  className,
  ...rest
}: { label: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`absolute p-2 text-neutral-400 transition-colors hover:text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500 ${className}`}
      {...rest}
    />
  );
}
