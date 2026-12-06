import Link from "next/link";
import TryAnythingStudio from "@/components/TryAnythingStudio";

export const metadata = {
  title: "Try Anything — TryAm",
  description:
    "Upload any garment photo — from any vendor, anywhere — and see yourself wearing it before you pay.",
};

export default function TryAnythingPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 pb-20">
      <header className="flex items-center justify-between py-6">
        <Link href="/" className="font-display text-3xl font-bold tracking-tight">
          Try<span className="text-clay">Am</span>
        </Link>
        <Link href="/" className="text-sm font-semibold text-ink/70 hover:text-clay">
          ← Back to the rack
        </Link>
      </header>

      <section className="py-6 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-clay">
          Try Anything
        </p>
        <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Saw it somewhere else? <span className="text-clay">Try it here.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-lg text-ink/70">
          The rack is just the beginning. Bring a garment from any vendor, any page, any
          screenshot — and see yourself in it before you pay them a single naira.
        </p>
      </section>

      <TryAnythingStudio />
    </main>
  );
}
