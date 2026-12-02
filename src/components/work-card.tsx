import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";
import { FlowDiagram } from "./flow-diagram";
import { KIND_LABEL, KIND_TONE, type Kind, isActiveStatus } from "./ui";

const TONE_BG: Record<string, string> = { lavender: "bg-lavender", mint: "bg-mint", butter: "bg-butter" };

/**
 * A project as a dark media card (after Toyfight): the visual sits inset on
 * near-black, the name and one-liner sit on chips top-left, kind and status
 * bottom-left. The whole card links to the case study.
 */
export function WorkCard({
  project,
  kind,
  tall = false,
  priority = false,
}: {
  project: Project;
  kind: Kind;
  tall?: boolean;
  priority?: boolean;
}) {
  const href = project.caseStudy ? `/work/${project.slug}` : project.links.demo ?? "/work";
  const external = !project.caseStudy && !!project.links.demo;
  const kindBg = TONE_BG[KIND_TONE[kind]];

  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group relative flex flex-col overflow-hidden rounded-card bg-night text-paper"
    >
      <div className="relative z-10 flex flex-wrap items-start gap-1.5 p-4 sm:p-5">
        <span className="chip-pill bg-paper/10 px-3 pb-1 pt-0.5 font-pixel text-[1.6rem] leading-tight transition-colors group-hover:bg-paper group-hover:text-ink">
          {project.name}
        </span>
        <span className="chip-sq bg-paper/10 px-2.5 py-1.5 text-[0.8rem] text-paper/85">{project.role}</span>
      </div>

      <div
        className={`relative mx-4 sm:mx-10 ${
          project.image ? (tall ? "aspect-[4/3]" : "aspect-[16/10]") : "flex items-center py-4 md:min-h-[18rem]"
        }`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            fill
            priority={priority}
            sizes="(min-width: 768px) 55vw, 100vw"
            className="rounded-[6px] object-cover object-top transition-transform duration-[1.2s] ease-toy group-hover:scale-[1.02]"
          />
        ) : project.diagram ? (
          <div className="flex w-full items-center">
            <FlowDiagram nodes={project.diagram} onDark className="w-full" />
          </div>
        ) : (
          <ol className="flex w-full flex-col justify-center gap-3 font-mono text-[0.8rem] leading-relaxed text-night-soft">
            {(project.caseStudy?.built ?? [project.detail]).slice(0, 4).map((b, i) => (
              <li key={b} className="flex gap-3">
                <span className="text-paper/40">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-paper/85">{b}</span>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className="relative z-10 mt-auto flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
        <div className="flex flex-wrap gap-1.5">
          <span className={`rounded-sq px-2 py-1 font-mono text-label uppercase text-ink ${kindBg}`}>{KIND_LABEL[kind]}</span>
          <span className="inline-flex items-center gap-1.5 rounded-sq border border-night-line px-2 py-1 font-mono text-label uppercase text-night-soft">
            {isActiveStatus(project.status) && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#3FCF8E]" />}
            {project.status}
          </span>
        </div>
        <span aria-hidden className="chip-pill inline-flex h-9 w-9 items-center justify-center bg-paper/10 transition-colors group-hover:bg-butter group-hover:text-ink">
          {external ? "↗" : "→"}
        </span>
      </div>
    </Link>
  );
}

/** Client sites: lighter cards — they're live, so the screenshot and link do the talking. */
export function ClientCard({ project, index }: { project: Project; index: number }) {
  return (
    <a href={project.links.demo} target="_blank" rel="noreferrer" id={project.slug} className="group block scroll-mt-24">
      <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-raised">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} homepage`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-[1.2s] ease-toy group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-end p-5">
            <span className="font-mono text-label uppercase text-ink-faint">{project.links.demo?.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
          </div>
        )}
        <span className={`${index % 2 ? "chip-pill" : "chip-sq"} absolute left-3 top-3 bg-paper px-2.5 py-1.5 text-sm font-medium group-hover:bg-butter`}>
          {project.name}
        </span>
      </div>
      <p className="mt-3 text-sm text-ink-soft text-pretty">{project.oneLiner}</p>
      <p className="mt-2 font-mono text-label uppercase text-ink-faint">{project.stack.join(" · ")} · Visit ↗</p>
    </a>
  );
}
