import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="mx-auto flex min-h-[60vh] max-w-content flex-col justify-center px-6 py-20">
        <p className="font-mono text-xs text-ink-soft">$ cat ./this-page</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          404: cat: no such file or directory
        </h1>
        <p className="mt-5 max-w-[52ch] text-ink-soft">
          Whatever you were looking for isn&rsquo;t here. It either moved, never
          existed, or I broke a link somewhere &mdash; worth a screenshot if the
          latter.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex w-fit items-center gap-2 border border-line px-4 py-2 font-mono text-sm text-ink transition-colors hover:border-signal hover:text-signal"
        >
          cd ~
        </Link>
      </main>
      <Footer />
    </>
  );
}
