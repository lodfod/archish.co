import { CSSProperties, ReactNode, useState } from "react";
import { AcademicCapIcon, MapPinIcon } from "@heroicons/react/24/outline";
import { Tooltip } from "@material-tailwind/react";
import Header from "../Header";
import headShot from "../assets/headshot.webp";
import { JAZZ, MOVE, PRIME, Release, SOLO } from "./releases";

/** An element's place in the queue as the page comes up; see .rise. */
const turn = (n: number) => ({ "--n": n } as CSSProperties);

function A({ href, children }: { href: string; children: ReactNode }) {
  const away = href.startsWith("http") && { target: "_blank", rel: "noreferrer" };
  return (
    <a href={href} className="glow" {...away}>
      {children}
    </a>
  );
}

interface Entry {
  name: string;
  when?: string;
  title?: string;
  href?: string;
  what: ReactNode;
}

const WORK: Entry[] = [
  {
    name: "cocreate",
    when: "2025–present",
    title: "co-founder",
    href: "https://cocreate.so",
    what: "a set of tools empowering professional video producers and agencies to keep up with the ever-increasing amount of content being created in today's world.",
  },
  {
    name: "holistic ai",
    when: "2024",
    title: "ml engineering & research",
    href: "https://holisticai.com",
    what: (
      <>
        research across a broad variety of ai applications. check out{" "}
        <A href="https://arxiv.org/abs/2409.11353">our paper</A> on llm hallucination mitigation.
      </>
    ),
  },
  {
    name: "upside",
    when: "2021–2023",
    title: "co-founder",
    href: "https://upside-landing-next-r34f.vercel.app/",
    what: "an llm-powered second brain, backed by general catalyst through rough draft ventures at a multi-million dollar valuation.",
  },
  {
    name: "paypal",
    when: "2022 & 2023",
    title: "software engineering intern",
    what: "cross-channel payments tools for large merchants and robotic testing automations.",
  },
];

const MUSIC: Entry[] = [
  {
    name: "solo piano",
    what: (
      <>
        several compositions as a solo artist, available on{" "}
        <A href="https://open.spotify.com/artist/4f5hsDIno1YcAWvudVPyeu?si=NOZUlFIgTNOfe2Iz3Pe9Og">
          spotify
        </A>{" "}
        + <A href="https://music.apple.com/us/artist/archish-arun/1631020076">apple music</A>, and
        wherever else people listen.
        <Covers of={SOLO} />
      </>
    ),
  },
  {
    name: "jazz",
    what: (
      <>
        <A href="https://open.spotify.com/album/0t7A7IgPIQ6uIUnbcPSi1H">westwind</A>, with ethan
        buck, jonathan calixto, and nathan sariowan, plus tracks on records by connor sobieri and
        julen rodriguez.
        <Covers of={JAZZ} />
      </>
    ),
  },
  {
    name: "the move",
    href: "https://open.spotify.com/artist/2aK5qXDXYA2P94IwLm2jMC",
    what: (
      <>
        a new funk/rnb/pop band i started at stanford. we're not famous yet, but if you're reading
        this in the future, maybe we are! follow us on instagram{" "}
        <A href="https://instagram.com/whatsthemoveband">@whatsthemoveband</A> :)
        <Covers of={MOVE} />
      </>
    ),
  },
  {
    name: "52prime",
    href: "https://52prime.com",
    what: (
      <>
        a pop/funk production team. we compose, produce, and release music together.
        <Covers of={PRIME} />
      </>
    ),
  },
];

function GeneralView() {
  return (
    <div className="room min-h-screen font-dm text-[17px] leading-relaxed text-neutral-300">
      <Header figure="flamingo" />
      <main className="max-w-3xl px-5 pb-24 sm:box-content sm:px-10">
        <div className="flex items-center gap-5 sm:gap-7">
          <img
            src={headShot}
            alt=""
            className="headshot h-24 w-24 rounded-full object-cover sm:h-36 sm:w-36"
          />
          <div>
            <h1 className="rise font-rasa text-4xl text-white sm:text-5xl">archish arun</h1>
            <div className="rise flex flex-col gap-x-5 text-sm text-neutral-400 sm:flex-row sm:text-base">
              <span className="flex items-center gap-1">
                <MapPinIcon className="w-4 stroke-2" />
                los altos, ca
              </span>
              <span className="flex items-center gap-1">
                <AcademicCapIcon className="w-4 stroke-2" />
                stanford university
              </span>
            </div>
          </div>
        </div>

        <p className="rise pt-10" style={turn(1)}>
          hey! my name is{" "}
          <Tooltip
            className="rounded-md bg-black px-2 py-1 text-white"
            content={<div>[ˈɑːʧɪʃ, "ar-cheesh"]</div>}
          >
            <span className="glow">archish</span>
          </Tooltip>
          , and i'm a college student studying computer science. after 2 years of undergrad at nyu, i
          transferred to stanford and discovered a newfound interest in human-centric artificial
          intelligence and linguistics.
        </p>

        <Heading n={2}>work</Heading>
        <Entries of={WORK} n={3} />

        <Heading n={7}>music</Heading>
        <Entries of={MUSIC} n={8} />
        <ul className="rise space-y-3 border-t border-white/10 pt-4" style={turn(12)}>
          <li>
            here is a{" "}
            <A href="https://www.youtube.com/watch?v=acpQSe8OUiA&list=PLMNm6DWa-B4rIOTQiMunqoU49_Gxw4Fyb&index=1">
              youtube playlist
            </A>{" "}
            of recent jazz/funk/pop/other performances. i'm mainly a piano player, but working on my
            bass chops & expanding my instrument arsenal!
          </li>
          <li>
            in high school, a friend and i wrote a spoken word poem about music's relevance. we{" "}
            <A href="https://www.youtube.com/watch?v=ejxvZd45hVw">performed it</A> at a tedx event.
          </li>
        </ul>

        <Heading n={13}>contact</Heading>
        <p className="rise" style={turn(14)}>
          i love meeting new people! feel free to reach out to me at{" "}
          <A href="mailto:me@archisharun.com">me@archisharun.com</A>
        </p>
      </main>
    </div>
  );
}

function Entries({ of, n }: { of: Entry[]; n: number }) {
  return (
    <dl>
      {of.map(({ name, when, title, href, what }, i) => (
        <div
          key={name}
          style={turn(n + i)}
          className="rise grid gap-x-6 border-t border-white/10 py-4 sm:grid-cols-[10rem_1fr]"
        >
          <dt className="font-rasa text-2xl leading-snug text-white">
            {href ? <A href={href}>{name}</A> : name}
            {[when, title].map(
              (line) =>
                line && (
                  <span
                    key={line}
                    className="ml-3 whitespace-nowrap font-dm text-xs text-neutral-400 sm:ml-0 sm:block"
                  >
                    {line}
                  </span>
                )
            )}
          </dt>
          <dd>{what}</dd>
        </div>
      ))}
    </dl>
  );
}

function Heading({ n, children }: { n: number; children: ReactNode }) {
  return (
    <h2 className="rise pb-2 pt-12 font-rasa text-3xl text-white" style={turn(n)}>
      {children}
    </h2>
  );
}

/** A strip of releases, edge to edge like the photos on /make. */
function Covers({ of }: { of: Release[] }) {
  const [shown, setShown] = useState<Release | null>(null);
  return (
    <div className="pt-4" onMouseLeave={() => setShown(null)}>
      <div className="grid grid-cols-4">
        {of.map((release) => (
          <a
            key={release.url}
            href={release.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${release.title} by ${release.by}, ${release.year}`}
            className="cover"
            onMouseEnter={() => setShown(release)}
            onFocus={() => setShown(release)}
            onBlur={() => setShown(null)}
          >
            <img src={release.cover} alt="" loading="lazy" className="aspect-square w-full object-cover" />
          </a>
        ))}
      </div>
      <p aria-hidden className="pt-2 text-sm text-neutral-400">
        <span className="text-white">{shown?.title}</span> {shown && `${shown.by}, ${shown.year}`}
        &nbsp;
      </p>
    </div>
  );
}

export default GeneralView;
