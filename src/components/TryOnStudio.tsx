"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useTryOn } from "clothsy-ai/react";
import { formatNaira, orderLink, type Garment } from "@/lib/garments";

const STATUS_TEXT: Record<string, string> = {
  preparing: "Preparing your photo…",
  uploading: "Sending your photo to the fitting room…",
  processing: "The fitting room is working… most results are ready in under 30 seconds.",
};

export default function TryOnStudio({ garment }: { garment: Garment }) {
  const { state, start, reset, resultUrl, error } = useTryOn({ endpoint: "/api/tryon" });
  const [photo, setPhoto] = useState<Blob | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const busy = state === "preparing" || state === "uploading" || state === "processing";

  function onFileChosen(file: File | undefined) {
    if (!file) return;
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  }

  async function useDemoModel() {
    const res = await fetch("/demo-model.jpg");
    const blob = await res.blob();
    setPhoto(blob);
    setPreview("/demo-model.jpg");
  }

  async function begin() {
    if (!photo || !consent || busy) return;
    await start(photo, garment.slug);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <section>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={garment.image}
          alt={garment.name}
          className="w-full rounded-3xl border border-ink/10 object-cover shadow-sm"
        />
        <h1 className="mt-6 font-display text-4xl font-semibold leading-tight">{garment.name}</h1>
        <p className="mt-2 text-2xl font-bold text-clay">{formatNaira(garment.priceNaira)}</p>
        <p className="mt-3 leading-relaxed text-ink/65">{garment.blurb}</p>
      </section>

      <section className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
        {state === "success" && resultUrl ? (
          <div>
            <h2 className="font-display text-2xl font-semibold">Here you are in it ✨</h2>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview ?? ""} alt="Your photo" className="w-full rounded-2xl object-cover" />
                <figcaption className="mt-2 text-center text-xs font-semibold text-ink/50">Your photo</figcaption>
              </figure>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resultUrl} alt={`You wearing the ${garment.name}`} className="w-full rounded-2xl object-cover" />
                <figcaption className="mt-2 text-center text-xs font-semibold text-clay">AI-generated try-on</figcaption>
              </figure>
            </div>
            <p className="mt-4 text-sm text-ink/55">
              This result is AI-generated. The image link works for 24 hours — long-press or
              right-click to save it now if you want to keep it.
            </p>
            <a
              href={orderLink(garment)}
              target="_blank"
              rel="noreferrer"
              className="mt-6 block rounded-full bg-[#1fa855] py-3.5 text-center font-bold text-white transition hover:brightness-110"
            >
              Order on WhatsApp
            </a>
            <div className="mt-3 flex gap-3">
              <button
                onClick={reset}
                className="flex-1 rounded-full border border-ink/15 py-3 font-bold transition hover:border-clay hover:text-clay"
              >
                Try it again
              </button>
              <Link
                href="/"
                className="flex-1 rounded-full border border-ink/15 py-3 text-center font-bold transition hover:border-clay hover:text-clay"
              >
                Try another garment
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <h2 className="font-display text-2xl font-semibold">Step into the fitting room</h2>

            <div className="mt-5">
              <p className="font-bold">1. Your photo</p>
              <p className="mt-1 text-sm text-ink/55">
                Best results: full-length, plain background, good light. JPEG or PNG, under 4 MB.
              </p>
              <input
                ref={fileInput}
                type="file"
                accept="image/jpeg,image/png"
                className="hidden"
                onChange={(e) => onFileChosen(e.target.files?.[0])}
              />
              <div className="mt-3 flex flex-wrap gap-3">
                <button
                  onClick={() => fileInput.current?.click()}
                  className="rounded-full bg-ink px-6 py-3 font-bold text-white transition hover:bg-clay"
                >
                  {photo ? "Change photo" : "Upload your photo"}
                </button>
                <button
                  onClick={useDemoModel}
                  className="rounded-full border border-ink/15 px-6 py-3 font-bold transition hover:border-clay hover:text-clay"
                >
                  Use our demo model
                </button>
              </div>
              {preview && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={preview}
                  alt="Your chosen photo"
                  className="mt-4 max-h-72 rounded-2xl border border-ink/10 object-contain"
                />
              )}
              <p className="mt-3 text-xs leading-relaxed text-ink/45">
                Your photo is sent to Clothsy AI to create the try-on. TryAm does not store it.
              </p>
            </div>

            <div className="mt-7">
              <p className="font-bold">2. Your consent</p>
              <label className="mt-2 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink/70">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#bc4518]"
                />
                I am 18 or older, and I agree to my photo being processed by Clothsy AI to
                create this try-on.
              </label>
            </div>

            <div className="mt-7">
              <p className="font-bold">3. See yourself in it</p>
              <button
                onClick={begin}
                disabled={!photo || !consent || busy}
                className="mt-3 w-full rounded-full bg-clay py-4 text-lg font-bold text-white shadow-lg shadow-clay/25 transition hover:bg-clay-deep disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              >
                {busy ? "Working…" : `Try on the ${garment.name}`}
              </button>
              {busy && (
                <p className="mt-4 animate-pulse text-center font-semibold text-clay">
                  {STATUS_TEXT[state]}
                </p>
              )}
              {state === "error" && (
                <div className="mt-4 rounded-2xl bg-red-50 p-4 text-sm leading-relaxed text-red-800">
                  <p className="font-bold">That try-on did not work.</p>
                  <p className="mt-1">{error ?? "Something went wrong."}</p>
                  <p className="mt-1">A failed try-on is refunded automatically — no credit was charged. Try a clearer, full-length photo.</p>
                  <button onClick={reset} className="mt-3 font-bold underline">
                    Start over
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
