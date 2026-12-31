import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/constant";

// Starter page: the full project stories come in Step 7
const WhatIBuild = () => (
  <section className="mx-auto min-h-svh max-w-5xl px-6 pb-24 pt-36 md:pt-48">
    <h1 className="text-6xl md:text-8xl">What I Build</h1>

    <ul className="mt-16 border-t border-line md:mt-24">
      {projects.map(({ id, title, tag, link }) => (
        <li key={id} className="border-b border-line">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-6 py-8 transition-colors hover:text-accent"
          >
            <span>
              <span className="block font-heading text-3xl leading-tight md:text-4xl">{title}</span>
              <span className="mt-2 block text-base text-muted">{tag}</span>
            </span>
            <ArrowUpRight size={24} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default WhatIBuild;
