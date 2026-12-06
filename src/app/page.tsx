import Link from "next/link";
import { GARMENTS } from "@/lib/garments";
import RackGrid from "@/components/RackGrid";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-20">
      <header className="flex items-center justify-between py-6">
        <span className="font-display text-3xl font-bold tracking-tight">
          Try<span className="text-clay">Am</span>
        </span>
        <a href="#how" className="text-sm font-semibold text-ink/70 hover:text-clay">
          How it works
        </a>
      </header>

      <section className="py-10 text-center sm:py-16">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-clay">
          The fitting room in your phone
        </p>
        <h1 className="mx-auto max-w-3xl font-display text-5xl font-semibold leading-[1.05] sm:text-6xl">
          See yourself in it. <span className="text-clay">Before</span> you pay for it.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-ink/70">
          Pick a garment, upload one full-length photo, and watch yourself wearing it in
          seconds — then order on WhatsApp, the way Nigeria already shops.
        </p>
        <a
          href="#shop"
          className="mt-8 inline-block rounded-full bg-clay px-8 py-3.5 font-bold text-white shadow-lg shadow-clay/25 transition hover:bg-clay-deep"
        >
          Enter the fitting room
        </a>
      </section>

      <section className="mb-16 rounded-3xl bg-clay px-6 py-10 text-center text-white shadow-xl shadow-clay/20 sm:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/80">New — Try Anything</p>
        <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-semibold leading-tight sm:text-4xl">
          Saw it on another vendor&apos;s page? Try it on here first.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/85">
          Upload any garment photo — from anywhere — plus your photo, and see yourself wearing
          it. The options can&apos;t finish.
        </p>
        <Link
          href="/try-anything"
          className="mt-6 inline-block rounded-full bg-white px-8 py-3.5 font-bold text-clay transition hover:bg-cream"
        >
          Try Anything
        </Link>
      </section>

      <RackGrid garments={GARMENTS} />

      <section id="how" className="mt-20 scroll-mt-8 rounded-3xl bg-ink px-6 py-10 text-cream sm:px-10">
        <h2 className="font-display text-3xl font-semibold">How it works</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {[
            ["1. Pick a piece", "Choose any garment from the rack — ankara, agbada, lace, streetwear."],
            ["2. Upload one photo", "A clear, full-length photo of you. It goes to our AI fitting room and is never stored by TryAm."],
            ["3. See it. Order it.", "In under 30 seconds you are wearing it. Love it? One tap orders it on WhatsApp."],
          ].map(([title, body]) => (
            <div key={title}>
              <h3 className="font-display text-xl font-semibold text-gold">{title}</h3>
              <p className="mt-2 leading-relaxed text-cream/75">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-16 border-t border-ink/10 pt-6 text-center text-sm text-ink/50">
        TryAm — a virtual try-on storefront powered by Clothsy AI. Every try-on result is
        AI-generated and labelled as such.
      </footer>
    </main>
  );
}
