"use client";

import { useRef, useState } from "react";
import Link from "next/link";

type Phase = "idle" | "uploading" | "processing" | "success" | "error";

export default function TryAnythingStudio() {
  const [person, setPerson] = useState<Blob | null>(null);
  const [personPreview, setPersonPreview] = useState<string | null>(null);
  const [garment, setGarment] = useState<File | null>(null);
  const [garmentPreview, setGarmentPreview] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [consent, setConsent] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const personInput = useRef<HTMLInputElement>(null);
  const garmentInput = useRef<HTMLInputElement>(null);

  const busy = phase === "uploading" || phase === "processing";

  async function useDemoModel() {
    const res = await fetch("/demo-model.jpg");
    setPerson(await res.blob());
    setPersonPreview("/demo-model.jpg");
  }

  function reset() {
    setPhase("idle");
    setResultUrl(null);
    setError(null);
  }

  async function begin() {
    if (!person || !garment || !consent || busy) return;
    setError(null);
    setResultUrl(null);
    setPhase("uploading");
    try {
      const form = new FormData();
      form.append("photo", person, "person.jpg");
      form.append("garment", garment, garment.name || "garment.jpg");
      form.append("title", title);
      form.append("consent", "true");
      const created = await fetch("/api/try-anything", { method: "POST", body: form });
      const createdJson = await created.json().catch(() => ({}));
      if (!created.ok) throw new Error(createdJson.message ?? "That try-on did not work.");

      setPhase("processing");
      const deadline = Date.now() + 180_000;
      while (Date.now() < deadline) {
        await new Promise((r) => setTimeout(r, 2500));
        const polled = await fetch(`/api/try-anything?id=${encodeURIComponent(createdJson.id)}`);
        const polledJson = await polled.json().catch(() => ({}));
        if (!polled.ok) throw new Error(polledJson.message ?? "That try-on did not work.");
        if (polledJson.status === "success" && polledJson.resultUrl) {
          setResultUrl(polledJson.resultUrl);
          setPhase("success");
          return;
        }
        if (polledJson.status === "failed") {
          throw new Error(polledJson.message ?? "The fitting room could not place that garment. Try a clearer garment photo.");
        }
      }
      throw new Error("That took too long — please try again.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "That try-on did not work.");
      setPhase("error");
    }
  }

  return (
    <section className="rounded-3xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
      {phase === "success" && resultUrl ? (
        <div>
          <h2 className="font-display text-2xl font-semibold">Here you are in it ✨</h2>
          <div className="mt-5 grid grid-cols-2 gap-4">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={personPreview ?? ""} alt="Your photo" className="w-full rounded-2xl object-cover" />
              <figcaption className="mt-2 text-center text-xs font-semibold text-ink/50">Your photo</figcaption>
            </figure>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={resultUrl} alt="You wearing the garment you uploaded" className="w-full rounded-2xl object-cover" />
              <figcaption className="mt-2 text-center text-xs font-semibold text-clay">AI-generated try-on</figcaption>
            </figure>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink/55">
            This result is AI-generated, and the image link works for 24 hours — save it now if
            you want to keep it. And now you know it suits you before you spend a single naira.
          </p>
          <div className="mt-6 flex gap-3">
            <button
              onClick={reset}
              className="flex-1 rounded-full bg-clay py-3.5 font-bold text-white transition hover:bg-clay-deep"
            >
              Try something else
            </button>
            <Link
              href="/"
              className="flex-1 rounded-full border border-ink/15 py-3.5 text-center font-bold transition hover:border-clay hover:text-clay"
            >
              Back to the rack
            </Link>
          </div>
        </div>
      ) : (
        <div>
          <div>
            <p className="font-bold">1. The garment — anything at all</p>
            <p className="mt-1 text-sm text-ink/55">
              A screenshot from a vendor&apos;s page, a photo from your gallery — if you can see
              it, you can try it. A clear, front-facing garment photo works best.
            </p>
            <input
              ref={garmentInput}
              type="file"
              accept="image/jpeg,image/png"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  setGarment(f);
                  setGarmentPreview(URL.createObjectURL(f));
                }
              }}
            />
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                onClick={() => garmentInput.current?.click()}
                className="rounded-full bg-ink px-6 py-3 font-bold text-white transition hover:bg-clay"
              >
                {garment ? "Change garment" : "Upload the garment"}
              </button>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What is it? e.g. Red dinner gown"
                maxLength={120}
                className="min-w-56 flex-1 rounded-full border border-ink/15 px-5 py-3 text-sm outline-none placeholder:text-ink/35 focus:border-clay"
              />
            </div>
            {garmentPreview && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={garmentPreview} alt="The garment you chose" className="mt-4 max-h-72 rounded-2xl border border-ink/10 object-contain" />
            )}
          </div>

          <div className="mt-8">
            <p className="font-bold">2. Your photo</p>
            <p className="mt-1 text-sm text-ink/55">
              Full-length, plain background, good light. JPEG or PNG, under 4 MB. It is sent to
              Clothsy AI to create the try-on — TryAm does not store it.
            </p>
            <input
              ref={personInput}
              type="file"
              accept="image/jpeg,image/png"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  setPerson(f);
                  setPersonPreview(URL.createObjectURL(f));
                }
              }}
            />
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                onClick={() => personInput.current?.click()}
                className="rounded-full bg-ink px-6 py-3 font-bold text-white transition hover:bg-clay"
              >
                {person ? "Change photo" : "Upload your photo"}
              </button>
              <button
                onClick={useDemoModel}
                className="rounded-full border border-ink/15 px-6 py-3 font-bold transition hover:border-clay hover:text-clay"
              >
                Use our demo model
              </button>
            </div>
            {personPreview && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={personPreview} alt="Your chosen photo" className="mt-4 max-h-72 rounded-2xl border border-ink/10 object-contain" />
            )}
          </div>

          <div className="mt-8">
            <p className="font-bold">3. Your consent</p>
            <label className="mt-2 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink/70">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-[#bc4518]"
              />
              I am 18 or older, and I agree to my photo being processed by Clothsy AI to create
              this try-on.
            </label>
          </div>

          <button
            onClick={begin}
            disabled={!person || !garment || !consent || busy}
            className="mt-8 w-full rounded-full bg-clay py-4 text-lg font-bold text-white shadow-lg shadow-clay/25 transition hover:bg-clay-deep disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            {busy ? "Working…" : "Try it on me"}
          </button>
          {busy && (
            <p className="mt-4 animate-pulse text-center font-semibold text-clay">
              {phase === "uploading"
                ? "Sending your photos to the fitting room…"
                : "The fitting room is working… most results are ready in under 30 seconds."}
            </p>
          )}
          {phase === "error" && (
            <div className="mt-4 rounded-2xl bg-red-50 p-4 text-sm leading-relaxed text-red-800">
              <p className="font-bold">That try-on did not work.</p>
              <p className="mt-1">{error}</p>
              <p className="mt-1">A failed try-on is refunded automatically — no credit was charged.</p>
              <button onClick={reset} className="mt-3 font-bold underline">
                Start over
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
