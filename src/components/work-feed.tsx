"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ImageSquare } from "@phosphor-icons/react/dist/ssr";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import type { Project } from "@/lib/content";
import { Reveal } from "./reveal";

// Deterministic per-project accent so the hover preview has some
// visual variety without depending on real screenshots yet.
const TILE_ACCENTS: Record<string, string> = {
  burti: "#d7263d",
  allsenadro: "#1c1c1e",
  smartparcel: "#2a6f5b",
  sahco: "#3d4f5c",
  "custodian-plc": "#5c2a3d",
  "interstate-securities": "#2f4b7c",
  mamahome: "#1f6f78",
  "osoa-foundation": "#9c6f1f",
  "black-earth-organics": "#3f5d3a",
  "happy-snout": "#b56a3c",
};

export function WorkFeed({
  projects,
  expanded = false,
}: {
  projects: Project[];
  expanded?: boolean;
}) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState<Project | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 24, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 200, damping: 24, mass: 0.5 });

  function handleMove(e: React.MouseEvent) {
    x.set(e.clientX);
    y.set(e.clientY);
  }

  return (
    <div className="relative divide-y divide-line border-t border-line" onMouseMove={handleMove}>
      {projects.map((project, i) => (
        <Reveal key={project.slug} delay={i * 0.04}>
          <article
            id={project.slug}
            onMouseEnter={() => setHovered(project)}
            onMouseLeave={() => setHovered((cur) => (cur?.slug === project.slug ? null : cur))}
            className="group grid scroll-mt-24 grid-cols-1 gap-4 py-8 transition-[padding] duration-300 md:grid-cols-12 md:gap-6 md:hover:pl-3"
          >
            <div className="md:col-span-2">
              <p className="font-mono text-xs text-ink-soft">{project.year}</p>
              <p className="mt-1 font-mono text-xs text-ink-soft">{project.status}</p>
            </div>

            <div className="md:col-span-7">
              <h3 className="text-xl font-medium tracking-tight text-ink transition-colors group-hover:text-signal">
                {project.name}
              </h3>
              <p className="mt-2 max-w-[60ch] text-ink-soft">{project.oneLiner}</p>
              {expanded && (
                <p className="mt-3 max-w-[60ch] text-ink-soft">{project.detail}</p>
              )}
              {project.image ? (
                <div className="mt-5 max-w-[60ch] overflow-hidden rounded-sm border border-line">
                  <Image
                    src={project.image}
                    alt={`${project.name} screenshot`}
                    width={1680}
                    height={945}
                    className="aspect-video w-full object-cover object-top"
                  />
                </div>
              ) : (
                expanded && (
                  <div className="mt-5 flex aspect-video max-w-[60ch] items-center justify-center border border-dashed border-line text-center">
                    <p className="max-w-[36ch] p-4 font-mono text-xs text-ink-soft">
                      {project.imagePlaceholder}
                    </p>
                  </div>
                )
              )}
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li
                    key={s}
                    className="border border-line px-2 py-0.5 font-mono text-xs text-ink-soft"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              {project.proof && (
                <p className="mt-4 max-w-[55ch] border-l-2 border-signal pl-3 text-sm text-ink-soft">
                  {project.proof}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2 md:col-span-3 md:items-end">
              {project.links.demo ? (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-ink transition-colors hover:text-signal"
                >
                  View live <ArrowUpRight size={14} weight="bold" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1 border border-dashed border-line px-2 py-1 font-mono text-xs text-ink-soft">
                  <ImageSquare size={14} /> demo link pending
                </span>
              )}
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-ink-soft transition-colors hover:text-signal"
                >
                  Source <ArrowUpRight size={14} weight="bold" />
                </a>
              )}
            </div>
          </article>
        </Reveal>
      ))}

      {/* Cursor-following preview: the site's one signature interaction. */}
      {!reduce && (
        <AnimatePresence>
          {hovered && (
            <motion.div
              className="pointer-events-none fixed left-0 top-0 z-30 hidden h-40 w-56 -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden md:flex"
              style={{ x: springX, y: springY }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="relative flex h-full w-full flex-col items-center justify-center gap-1 text-paper shadow-2xl"
                style={{ background: TILE_ACCENTS[hovered.slug] ?? "var(--ink)" }}
              >
                {hovered.image && (
                  <Image
                    src={hovered.image}
                    alt=""
                    fill
                    sizes="224px"
                    className="object-cover object-top opacity-80"
                  />
                )}
                <span className="relative font-mono text-[11px] tracking-wide opacity-70">
                  {hovered.year}
                </span>
                <span className="relative px-4 text-center text-sm font-medium leading-tight">
                  {hovered.name}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
