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
    what: "a mixing assistant for logic pro. give it stems, a reference track, and nontechnical descriptions of how you want your mix to sound. it builds the logic session, drives vst3 plugins, writes automations, comps takes, and achieves loudness targets, without using any generative audio tools.",
    links: [],
    picture: couplet,
  },
  {
    name: "the inconvenience store",
    when: "2026",
    what: "a late-night corner shop full of arcade cabinets, where simple tasks are impossible by your friends, in the form of 17 jackbox-style games designed for long distance friendships.",
    links: [{ label: "play", href: "https://inconvenience-store-production.up.railway.app" }],
    picture: store,
  },
  {
    name: "daily pickle",
    when: "2026",
    what: "one question a day with a binary choice. pick your answer, guess what the world will say, and wager pickles on it.",
    links: [{ label: "play", href: "https://dailypickle.org" }],
    picture: pickle,
  },
  {
    name: "phonetic2kanji",
    when: "2025",
    what: "fine-tuned linguistic models that turn japanese written by sound into the kanji it was meant to be. built on mt5, built with ryota sato (ryos17) for stanford's cs224n.",
    links: [github("lodfod/phonetic2kanji")],
  },
  {
    name: "page",
    when: "2026",
    what: "a small, quiet markdown editor for the mac. no toolbar and no sidebar. this has probably been done a million times before, but i wanted my own.",
    links: [github("lodfod/page")],
    picture: page,
  },
  {
    name: "photofile",
    when: "2026",
    what: "for photographers who keep their own library. it indexes photos across drives, works out which camera body took each one, finds duplicates, and organizes imports. semantic tagging + face detection as well.",
    links: [],
    picture: photofile,
  },
  {
    name: "aji",
    when: "2025",
    what: "a mac menu bar app that spots plans in your imessages and puts them on your calendar in one click. the default imessage underline -> calendar event wasn't smart enough.",
    links: [
      { label: "download", href: "https://github.com/lodfod/aji/releases" },
      github("lodfod/aji"),
    ],
    picture: aji,
  },
  {
    name: "thames",
    when: "2024",
    what: "a tool for measuring how often language models hallucinate. research conducted in collaboration with holistic ai, presented at a neurips 2024 workshop.",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2409.11353" },
      github("holistic-ai/THaMES"),
    ],
    picture: thames,
  },
];
