"use client";

import Image from "next/image";
import { useState } from "react";
import { categories, projects, type Project } from "@/lib/projects";

const spanClasses: Record<Project["span"], string> = {
  tall: "md:row-span-2 md:col-span-1 aspect-[3/4]",
  wide: "md:col-span-2 aspect-[16/10]",
  square: "aspect-square",
};

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("TODOS");

  const filtered =
    filter === "TODOS"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section
      id="portfolio"
      className="relative bg-ink px-6 py-32 md:px-12 md:py-48"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-4 text-[10px] uppercase tracking-widest2 text-bone/40">
              <span className="h-px w-10 bg-gradient-to-r from-orange to-magenta" />
              05 — Portfólio
            </div>
            <h2 className="title-display text-[12vw] leading-none md:text-[7vw]">
              <span className="headline-glow">NOSSAS</span>{" "}
              <span className="headline-orange">OBRAS</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                data-cursor="filtrar"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-[10px] uppercase tracking-widest2 transition-all ${
                  filter === cat
                    ? "cta-primary"
                    : "border border-bone/20 text-bone/70 hover:border-holo-cyan/60 hover:text-bone"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {filtered.map((p) => (
            <article
              key={p.id}
              data-cursor="assistir"
              className={`group relative overflow-hidden rounded-xl border border-bone/10 bg-panel/40 ${spanClasses[p.span]}`}
            >
              <Image
                src={p.poster}
                alt={p.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent opacity-95" />
              <div className="absolute inset-0 bg-gradient-to-tr from-magenta/20 via-transparent to-orange/10 mix-blend-overlay opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
                <div className="flex items-start justify-between text-[10px] uppercase tracking-widest2 text-bone/80">
                  <span className="rounded-full border border-holo-cyan/30 bg-ink/40 px-3 py-1 backdrop-blur-sm">
                    {p.category}
                  </span>
                  <span>{p.year}</span>
                </div>

                <div>
                  <div className="text-[10px] uppercase tracking-widest2 text-bone/60">
                    {p.client}
                  </div>
                  <h3 className="title-display mt-2 text-3xl text-bone md:text-5xl">
                    {p.title}
                  </h3>
                  <div className="mt-6 flex items-center gap-3 text-[10px] uppercase tracking-widest2 text-orange opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <span className="block h-px w-8 bg-orange" />
                    Assistir
                  </div>
                </div>
              </div>

              <div className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-bone/40 bg-ink/50 backdrop-blur-sm transition-all duration-500 group-hover:border-orange group-hover:bg-orange">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  className="text-bone transition-colors group-hover:text-ink"
                  fill="currentColor"
                >
                  <path d="M2 1.5v11l10-5.5z" />
                </svg>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <a
            href="#contato"
            data-cursor="ver mais"
            className="cta-primary ring-pulse inline-flex items-center gap-3 rounded-full px-8 py-4 text-[11px]"
          >
            Quero o meu vídeo
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M1 7h12M8 2l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
