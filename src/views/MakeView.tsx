import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { Link, NavLink, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import Feed from "../gallery/Feed";
import Viewer from "../gallery/Viewer";
import { Gallery, loadedGallery, loadGallery, Photo, photosIn } from "../gallery/types";

/** Things I make. For now, photographs. */
function MakeView() {
  const { slug } = useParams();
  const [search, setSearch] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [gallery, setGallery] = useState<Gallery | null>(loadedGallery);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    loadGallery().then(setGallery, (error) => {
      console.error(error);
      setFailed(true);
    });
  }, []);

  // The rest of the site is dark, set on <html>. Photos get a white wall.
  useLayoutEffect(() => {
    const { style } = document.documentElement;
    style.backgroundColor = "#fff";
    return () => {
      style.backgroundColor = "";
    };
  }, []);

  const photos = useMemo(() => (gallery ? photosIn(gallery, slug) : []), [gallery, slug]);
  const collections = gallery?.collections.filter((c) => c.photos.length) ?? [];
  const current = collections.find((c) => c.slug === slug);

  useEffect(() => {
    const before = document.title;
    document.title = `${current?.title.toLowerCase() ?? "photographs"} — archish arun`;
    return () => {
      document.title = before;
    };
  }, [current]);

  // The open photo is in the address, so it can be linked to and Back closes it.
  const openId = search.get("photo");
  const at = openId ? photos.findIndex((p) => p.id === openId) : -1;
  const open = useCallback(
    (photo: Photo) => setSearch({ photo: photo.id }, { state: { fromFeed: true } }),
    [setSearch]
  );
  const show = useCallback(
    (photo: Photo) => setSearch({ photo: photo.id }, { replace: true, state: location.state }),
    [setSearch, location.state]
  );
  const close = useCallback(() => {
    if (location.state?.fromFeed) navigate(-1);
    else setSearch({}, { replace: true });
  }, [location.state, navigate, setSearch]);

  const unknown = Boolean(gallery && slug && !current);

  return (
    <div className="min-h-screen bg-white font-rasa text-neutral-900">
      <header className="flex flex-col gap-x-10 gap-y-3 px-5 pb-8 pt-6 sm:flex-row sm:items-baseline sm:justify-between sm:px-10 sm:pb-14 sm:pt-9">
        <Link to="/" className="shrink-0 text-3xl leading-none">
          archish arun
        </Link>
        {collections.length > 0 && (
          <nav aria-label="Collections" className="flex flex-wrap gap-x-5 gap-y-1 text-lg leading-tight">
            <Tab to="/make">everything</Tab>
            {collections.map((c) => (
              <Tab key={c.slug} to={`/make/${c.slug}`}>
                {c.title.toLowerCase()}
              </Tab>
            ))}
          </nav>
        )}
      </header>

      <main>
        <h1 className="sr-only">{current?.title ?? "Photographs"}</h1>
        {photos.length > 0 && <Feed key={slug ?? ""} photos={photos} onOpen={open} />}
        {(failed || unknown || (gallery && !photos.length)) && (
          <p className="rise px-5 py-20 text-xl text-neutral-500 sm:px-10">
            {failed ? (
              "the photos didn't load. try again in a minute."
            ) : unknown ? (
              <>
                there's no collection here.{" "}
                <Link to="/make" className="text-neutral-900 underline underline-offset-4">
                  see everything
                </Link>
              </>
            ) : (
              "nothing here yet."
            )}
          </p>
        )}
      </main>

      {at >= 0 && (
        <Viewer
          photo={photos[at]}
          previous={photos[at - 1]}
          next={photos[at + 1]}
          onShow={show}
          onClose={close}
        />
      )}
    </div>
  );
}

function Tab({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `relative pb-0.5 transition-colors ${
          isActive
            ? "tab-on"
            : "text-neutral-500 hover:text-neutral-900"
        }`
      }
    >
      {children}
    </NavLink>
  );
}

export default MakeView;
