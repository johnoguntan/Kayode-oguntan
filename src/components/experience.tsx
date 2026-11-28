import { EMPLOYMENT, EDUCATION, NOW, NOW_UPDATED } from "@/lib/content";
import { Label } from "./ui";
import { Reveal } from "./reveal";

export function Experience() {
  return (
    <>
      <ol className="mt-10 border-t border-line">
        {EMPLOYMENT.map((job) => (
          <li key={job.role + job.org} className="border-b border-line">
            <Reveal className="grid grid-cols-1 gap-3 py-8 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-3">
                <span className="inline-flex rounded-sq bg-chip px-2 py-1 font-mono text-label uppercase text-ink-soft">{job.period}</span>
              </div>
              <div className="md:col-span-9">
                <h3 className="text-xl font-medium tracking-tight">
                  {job.role}
                  <span className="text-ink-faint"> · </span>
                  {job.orgUrl ? (
                    <a href={job.orgUrl} target="_blank" rel="noreferrer" className="text-ink-soft underline decoration-line-strong underline-offset-4 hover:text-ink">
                      {job.org}
                    </a>
                  ) : (
                    <span className="text-ink-soft">{job.org}</span>
                  )}
                </h3>
                <ul className="mt-3 max-w-[70ch] space-y-2">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-ink-soft text-pretty">
                      <span aria-hidden className="mt-[0.7rem] h-px w-3 shrink-0 bg-line-strong" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <div className="grid grid-cols-1 gap-10 pt-14 md:grid-cols-12 md:gap-8">
        <Label className="md:col-span-3">Education</Label>
        <ul className="space-y-6 md:col-span-4">
          {EDUCATION.map((ed) => (
            <li key={ed.name}>
              <p className="font-medium">{ed.name}</p>
              <p className="text-sm text-ink-soft">{ed.org}</p>
              <p className="mt-1 font-mono text-label uppercase text-ink-faint">{ed.period}</p>
              {"note" in ed && ed.note && <p className="mt-2 text-sm text-ink-soft">{ed.note}</p>}
            </li>
          ))}
        </ul>
        <div className="md:col-span-5">
          <div className="rounded-card bg-night p-6 text-paper">
            <p className="font-mono text-label uppercase text-night-soft">Now · {NOW_UPDATED}</p>
            <ul className="mt-4 space-y-3">
              {NOW.map((line) => (
                <li key={line} className="flex gap-3 text-sm text-pretty">
                  <span aria-hidden className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#3FCF8E]" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
