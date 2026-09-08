import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { CONTACT } from "@/lib/content";
import { Magnetic } from "./magnetic";
import { Reveal } from "./reveal";

const CHANNELS = [
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: "Phone", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s+/g, "")}` },
  { label: "GitHub", value: "View profile", href: CONTACT.github },
  { label: "LinkedIn", value: "Connect", href: CONTACT.linkedin },
];

// The one section on the page that inverts — a deliberate full-bleed break
// in the rhythm, and the last thing anyone reads before the footer. Not a
// form (no mailing list to wire it to yet), just the clearest possible
// invitation to actually reach out.
export function ContactCTA() {
  return (
    <section className="relative mx-[calc(50%-50vw)] w-screen bg-ink text-paper">
      <div className="mx-auto max-w-content px-6 py-20 md:py-28">
        <Reveal>
          <h2 className="max-w-[16ch] text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            Building something ambitious? Let&rsquo;s talk.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-5 max-w-[50ch] text-paper/70">
            Open to full-stack and cloud roles, and to hard, well-scoped
            freelance builds. Pick whichever channel you&rsquo;ll actually use.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map((channel, i) => (
            <Reveal key={channel.label} delay={0.2 + i * 0.06}>
              <Magnetic strength={0.3}>
                <a
                  href={channel.href}
                  target={channel.href.startsWith("mailto:") || channel.href.startsWith("tel:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className={`group flex items-center justify-between gap-3 border border-paper/20 px-5 py-4 transition-colors hover:bg-paper/5 ${
                    i % 2 === 0 ? "hover:border-signal" : "hover:border-accent"
                  }`}
                >
                  <span>
                    <span className="block font-mono text-xs text-paper/60">{channel.label}</span>
                    <span className="mt-1 block truncate text-paper">{channel.value}</span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    weight="bold"
                    className="shrink-0 text-paper/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-paper"
                  />
                </a>
              </Magnetic>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
