import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Container, Label, PixelTitle } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main>
        <Container className="flex min-h-[60vh] flex-col justify-center gap-6 py-24">
          <Label>Error 404</Label>
          <PixelTitle as="h1" size="display" words={["Page", "not", "found."]} tones={["chip", "butter", "chip"]} />
          <p className="max-w-[46ch] text-lg text-ink-soft">This page moved or never existed. If a link on this site sent you here, I&rsquo;d like to know.</p>
          <div className="flex flex-wrap gap-1.5">
            <Link href="/" className="chip-pill inline-flex h-12 items-center bg-ink px-5 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-paper">Back home</Link>
            <Link href="/work" className="chip-sq inline-flex h-12 items-center bg-chip px-5 font-mono text-[0.75rem] uppercase tracking-[0.06em] hover:bg-ink hover:text-paper">See the work</Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
