import { notFound } from "next/navigation";
import Link from "next/link";
import { GARMENTS, getGarment } from "@/lib/garments";
import TryOnStudio from "@/components/TryOnStudio";

export function generateStaticParams() {
  return GARMENTS.map((g) => ({ slug: g.slug }));
}

export default async function TryPage(props: PageProps<"/try/[slug]">) {
  const { slug } = await props.params;
  const garment = getGarment(slug);
  if (!garment) notFound();

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-20">
      <header className="flex items-center justify-between py-6">
        <Link href="/" className="font-display text-3xl font-bold tracking-tight">
          Try<span className="text-clay">Am</span>
        </Link>
        <Link href="/" className="text-sm font-semibold text-ink/70 hover:text-clay">
          ← Back to the rack
        </Link>
      </header>
      <TryOnStudio garment={garment} />
    </main>
  );
}
