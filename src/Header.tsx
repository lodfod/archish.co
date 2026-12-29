import { ReactNode } from "react";
import { Link } from "react-router-dom";
import camera from "./assets/archish_camera.png";
import laptop from "./assets/archish_laptop.png";
import flamingo from "./assets/archish_flamingo.png";

/** The home page's figures, and where in its file each one is: they have empty edges. */
const FIGURES = {
  flamingo: { src: flamingo, file: [612, 408], x: 174, y: 131, w: 246, h: 157 },
  camera: { src: camera, file: [281, 308], x: 42, y: 1, w: 231, h: 307 },
  laptop: { src: laptop, file: [480, 369], x: 0, y: 0, w: 480, h: 369 },
};

/** How much of the page each covers, in square pixels, so none looks bigger. */
const AREA = 760;

/**
 * The top of every page but the home page. The square means home; beside it is the
 * figure that was clicked there to get here. The page's own links go in children.
 * Square, feet and lettering all stand on one line.
 */
export default function Header({
  figure,
  children,
}: {
  figure: keyof typeof FIGURES;
  children?: ReactNode;
}) {
  const { src, file, x, y, w, h } = FIGURES[figure];
  const scale = Math.sqrt(AREA / (w * h));
  return (
    <header className="arrive flex flex-col gap-x-10 gap-y-3 px-5 pb-6 pt-5 font-rasa sm:flex-row sm:items-baseline sm:justify-between sm:px-10 sm:pb-10 sm:pt-8">
      <Link to="/" aria-label="Home" className="home flex h-8 w-max shrink-0 items-end gap-2.5">
        <span className="home-square" />
        <span className="relative" style={{ width: w * scale, height: h * scale }}>
          <img
            src={src}
            alt=""
            className="absolute max-w-none"
            style={{ width: file[0] * scale, left: -x * scale, top: -y * scale }}
          />
        </span>
      </Link>
      {children}
    </header>
  );
}
