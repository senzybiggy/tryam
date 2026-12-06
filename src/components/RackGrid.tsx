"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatNaira, type Category, type Garment } from "@/lib/garments";

const FILTERS: Array<"All" | Category> = ["All", "Women", "Men", "Unisex"];

export default function RackGrid({ garments }: { garments: Garment[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = filter === "All" ? garments : garments.filter((g) => g.category === filter);

  return (
    <section id="shop" className="scroll-mt-8">
      <h2 className="font-display text-3xl font-semibold">The rack</h2>
      <p className="mt-2 text-ink/60">
        {garments.length} pieces. Every one of them try-on ready.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-5 py-2 text-sm font-bold transition ${
              filter === f
                ? "bg-clay text-white shadow-md shadow-clay/25"
                : "border border-ink/15 bg-white hover:border-clay hover:text-clay"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((g) => (
          <article
            key={g.slug}
            className="group overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-sm transition hover:shadow-xl"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-sand">
              <Image
                src={g.image}
                alt={g.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-cream">
                {g.category}
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-xl font-semibold leading-snug">{g.name}</h3>
                <span className="whitespace-nowrap font-bold text-clay">
                  {formatNaira(g.priceNaira)}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{g.blurb}</p>
              <Link
                href={`/try/${g.slug}`}
                className="mt-4 block rounded-full bg-ink py-3 text-center font-bold text-white transition hover:bg-clay"
              >
                Try it on
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
