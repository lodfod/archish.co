import { CSSProperties } from "react";
import Header from "../Header";
import { Project, PROJECTS } from "./projects";

const turn = (n: number) => ({ "--n": n } as CSSProperties);

export default function BuildView() {
  return (
    <div className="room min-h-screen font-dm text-[17px] leading-relaxed text-neutral-300">
      <Header figure="laptop" />
      <main className="max-w-5xl px-5 pb-24 sm:box-content sm:px-10">
        <h1 className="rise pb-8 font-rasa text-4xl text-white sm:text-5xl">things i've built</h1>
        {PROJECTS.map((project, i) => (
          <article
            key={project.name}
            style={turn(i + 1)}
            className="project rise grid gap-x-12 gap-y-5 items-start border-t border-white/10 py-8 md:grid-cols-[2fr_3fr]"
          >
            <div>
              <h2 className="font-rasa text-3xl leading-tight text-white">{project.name}</h2>
              <p className="text-sm text-neutral-400">{project.when}</p>
              <p className="pt-3">{project.what}</p>
              {project.links.length > 0 && (
                <p className="flex gap-6 pt-3">
                  {project.links.map(({ label, href }) => (
                    <a
                      key={href}
                      href={href}
                      className="glow"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${label}: ${project.name}`}
                    >
                      {label}
                    </a>
                  ))}
                </p>
              )}
            </div>
            <Picture of={project} />
          </article>
        ))}
      </main>
    </div>
  );
}

function Picture({ of: { name, picture, links } }: { of: Project }) {
  if (!picture) return null;
  const image = <img src={picture} alt={`${name}, on screen`} className="plate w-full" />;
  if (!links.length) return image;
  return (
    <a href={links[0].href} target="_blank" rel="noreferrer">
      {image}
    </a>
  );
}
