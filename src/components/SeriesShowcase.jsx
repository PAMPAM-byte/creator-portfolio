"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import CoverMedia from "@/components/CoverMedia";
import ProjectModal from "@/components/ProjectModal";
import { seriesProjects } from "@/data/projects";
import { previewSrc } from "@/lib/embed";

export default function SeriesShowcase() {
  const [watching, setWatching] = useState(null);

  return (
    <>
      <div className="space-y-16 md:space-y-24">
        {seriesProjects.map((project) => {
          const vertical = project.frame === "vertical";
          const specs = project.facts.filter((fact) =>
            ["Format", "Length", "Tools"].includes(fact.label),
          );
          return (
            <article
              key={project.slug}
              className="grid items-center gap-8 md:grid-cols-12 md:gap-10"
            >
              <button
                type="button"
                onClick={() => setWatching(project)}
                aria-label={`Play the ${project.title} trailer`}
                className={`group relative block w-full overflow-hidden bg-panel-2 ${
                  vertical
                    ? "mx-auto aspect-[9/16] max-w-[360px] md:col-span-5"
                    : "aspect-video md:col-span-7"
                }`}
              >
                <CoverMedia
                  src={previewSrc(project)}
                  poster={project.thumbnail}
                  alt={project.thumbnailAlt}
                  sizes={
                    vertical
                      ? "(max-width: 768px) 100vw, 360px"
                      : "(max-width: 768px) 100vw, 58vw"
                  }
                />
                <span className="eyebrow absolute bottom-4 left-4 flex items-center gap-2 bg-snow px-3.5 py-2.5 text-ink">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-3.5 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M7 4.5v15l12-7.5z" />
                  </svg>
                  {project.videoUrl ? "Watch trailer" : "Trailer coming soon"}
                </span>
              </button>

              <div className={vertical ? "md:col-span-7" : "md:col-span-5"}>
                <h3 className="display text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[0.92] text-snow">
                  {project.title}
                </h3>
                <p className="mt-5 max-w-xl text-lg leading-8 text-snow/80">
                  {project.summary}
                </p>
                <dl className="mt-8 max-w-xl border-t border-panel-line">
                  {specs.map((fact) => (
                    <div
                      key={fact.label}
                      className="border-b border-panel-line py-4"
                    >
                      <dt className="eyebrow text-panel-mute">{fact.label}</dt>
                      <dd className="mt-1.5 text-[15px] leading-7">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                  <div className="border-b border-panel-line py-4">
                    <dt className="eyebrow text-panel-mute">What was hard</dt>
                    <dd className="mt-1.5 text-[15px] leading-7">
                      {project.caseStudy.challenge}
                    </dd>
                  </div>
                </dl>
                <Link
                  href={`/work/${project.slug}`}
                  className="nav-link mt-6 text-sm font-medium text-snow"
                >
                  Case study →
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <AnimatePresence>
        {watching ? (
          <ProjectModal project={watching} onClose={() => setWatching(null)} />
        ) : null}
      </AnimatePresence>
    </>
  );
}
