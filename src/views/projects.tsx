import aji from "../assets/projects/aji.webp";
import couplet from "../assets/projects/couplet.webp";
import page from "../assets/projects/page.webp";
import photofile from "../assets/projects/photofile.webp";
import pickle from "../assets/projects/pickle.webp";
import store from "../assets/projects/store.webp";
import thames from "../assets/projects/thames.webp";

export interface Project {
  name: string;
  when: string;
  what: string;
  /** Where to try it, get it or read it, the best one first. */
  links: { label: string; href: string }[];
  /** A screenshot, if there is anything to see. */
  picture?: string;
}

const github = (repo: string) => ({ label: "source", href: `https://github.com/${repo}` });

export const PROJECTS: Project[] = [
  {
    name: "couplet",
    when: "2026",
    what: "a mixing assistant for logic pro. give it stems, a song you love the sound of, and a few plain words; it builds the session in logic, listens back, and keeps adjusting.",
    links: [],
    picture: couplet,
  },
  {
    name: "the inconvenience store",
    when: "2026",
    what: "a late-night corner shop full of arcade cabinets, where simple errands are made much harder by your friends. 17 multiplayer games, best played on a call.",
    links: [{ label: "play", href: "https://inconvenience-store-production.up.railway.app" }],
    picture: store,
  },
  {
    name: "daily pickle",
    when: "2026",
    what: "one question a day with two answers. pick yours, guess what most people will say, and wager pickles on it.",
    links: [{ label: "play", href: "https://dailypickle.org" }],
    picture: pickle,
  },
  {
    name: "phonetic2kanji",
    when: "2025",
    what: "models that turn japanese written by sound into the kanji it was meant to be. fine-tuned mt5, built with ryos17 for stanford's cs224n.",
    links: [github("lodfod/phonetic2kanji")],
  },
  {
    name: "page",
    when: "2026",
    what: "a small, quiet markdown editor for the mac. no toolbar and no sidebar, and the symbols only show on the line you're editing.",
    links: [github("lodfod/page")],
    picture: page,
  },
  {
    name: "photofile",
    when: "2026",
    what: "for photographers who keep their own library. it indexes photos across drives, works out which camera body took each one, finds duplicates, and files imports away.",
    links: [],
    picture: photofile,
  },
  {
    name: "aji",
    when: "2025",
    what: "a mac menu bar app that spots plans in your imessages and puts them on your calendar in one click. made for people with adhd.",
    links: [
      { label: "download", href: "https://github.com/lodfod/aji/releases" },
      github("lodfod/aji"),
    ],
    picture: aji,
  },
  {
    name: "thames",
    when: "2024",
    what: "a tool for measuring how often language models make things up, and making them do it less. my work with the team at holistic ai, presented at a neurips 2024 workshop.",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2409.11353" },
      github("holistic-ai/THaMES"),
    ],
    picture: thames,
  },
];
