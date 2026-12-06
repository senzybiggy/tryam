# TryAm — See yourself in it. Before you pay for it.

TryAm is a virtual try-on storefront for Nigerian and West African fashion. A shopper picks a garment, adds a full-length photo, gives consent, and sees themselves wearing it in under 30 seconds — then orders on WhatsApp. With **Try Anything** mode, the rack is endless: shoppers can upload *any* garment photo, from any vendor anywhere, and try that on too.

Built for [HackTheFashion Global '26](https://hackthefashion-global-26.devpost.com/) (Try-On Commerce track) on the Clothsy AI virtual try-on API.

**Live demo:** https://tryam-adeyemoseun118-6913s-projects.vercel.app

## What it does

- **The rack** — 100 Nigerian/West African pieces (Ankara, Aso Oke, Adire, Kente, Isiagu, lace, sequins…) with Women / Men / Unisex filters and naira prices.
- **The fitting room** — upload a photo (or use the demo model), tick the 18+ consent box, and the Clothsy engine renders you wearing the garment. Results are labelled AI-generated, with a note that the result link lasts 24 hours. Failed try-ons are refunded automatically, and the UI says so.
- **Try Anything** — a second door: upload any garment photo plus your photo and try on clothes that are not in the store at all. A vendor's Instagram screenshot becomes a fitting room.
- **WhatsApp ordering** — every result carries an order button that opens WhatsApp with the garment name and price prefilled.

## How it works

- Next.js 16 (App Router) + React 19 + Tailwind CSS 4.
- Catalogue try-ons use the official `clothsy-ai` SDK's Next.js route handler (`createTryOnRoute`); the API key stays server-side and the browser only ever sends a garment slug — the product image URL is resolved on the server.
- Try Anything uses a custom route (`/api/try-anything`) built on the SDK's core client: both images are uploaded server-side, then a try-on is created from the returned image IDs. Consent is enforced on the server, uploads are validated (JPEG/PNG, ≤ 4 MB), and cross-site posts are rejected.
- Every person's image is processed only with explicit consent (18+ checkbox, enforced client- and server-side); TryAm stores no shopper photos.

## Run it locally

```bash
npm install
cp .env.example .env.local   # add your CLOTHSY_API_KEY
npm run dev
```

> **Note on demo imagery:** the garment and model photographs under `public/` are AI-generated demo assets served from the production deployment above (the catalogue data itself lives in `src/lib/garments.ts`). They are not included in this repository snapshot.

## Credits & licence

Try-on engine: [Clothsy AI](https://clothsyai.fabricvton.com). Garment and model imagery in this demo catalogue is AI-generated. Built by Adeyemo Seun (Dammy) with Muse.
