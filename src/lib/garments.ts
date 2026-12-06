export type Category = "Women" | "Men" | "Unisex";

export interface Garment {
  slug: string;
  name: string;
  title: string; // sent to the Clothsy engine so it knows what it is placing
  priceNaira: number;
  image: string; // path under /public
  blurb: string;
  category: Category;
}

export const GARMENTS: Garment[] = [
  {
    slug: "ankara-blazer",
    name: "Ankara Patchwork Blazer",
    title: "Ankara print blazer",
    priceNaira: 45000,
    image: "/garments/ankara-blazer.jpg",
    blurb: "A riot of prints, tailored sharp. The blazer that starts conversations.",
    category: "Unisex",
  },
  {
    slug: "agbada-set",
    name: "Agbada Grand Set — White & Gold",
    title: "White agbada grand boubou robe with gold embroidery",
    priceNaira: 120000,
    image: "/garments/agbada-set.jpg",
    blurb: "Full owambe grandeur. Flowing sleeves, gold embroidery, pure presence.",
    category: "Men",
  },
  {
    slug: "ankara-gown",
    name: "Ankara Mermaid Gown",
    title: "Long Ankara mermaid gown",
    priceNaira: 68000,
    image: "/garments/ankara-gown.jpg",
    blurb: "Fitted through the body, flaring at the hem. Red-carpet energy, ankara soul.",
    category: "Women",
  },
  {
    slug: "senator-style",
    name: "Senator Style — Deep Green",
    title: "Senator style two-piece outfit",
    priceNaira: 55000,
    image: "/garments/senator-style.jpg",
    blurb: "Clean, plain, perfectly tailored. The quiet-confidence two-piece.",
    category: "Men",
  },
  {
    slug: "lace-gown",
    name: "White Lace Evening Gown",
    title: "White lace evening gown",
    priceNaira: 95000,
    image: "/garments/lace-gown.jpg",
    blurb: "Delicate floral lace over a classic silhouette. For the nights that matter.",
    category: "Women",
  },
  {
    slug: "kente-bomber",
    name: "Kente Bomber Jacket",
    title: "Kente cloth bomber jacket",
    priceNaira: 38000,
    image: "/garments/kente-bomber.jpg",
    blurb: "Streetwear cut, heritage cloth. Bold geometry in orange, green and gold.",
    category: "Unisex",
  },
  {
    slug: "adire-shirt",
    name: "Adire Batik Shirt",
    title: "Adire batik tie-dye shirt",
    priceNaira: 28000,
    image: "/garments/adire-shirt.jpg",
    blurb: "Indigo hand-dyed batik with white sun-circle patterns. No two are ever alike.",
    category: "Unisex",
  },
  {
    slug: "kaftan",
    name: "Embroidered Kaftan — Sand",
    title: "Men's kaftan robe with chest embroidery",
    priceNaira: 75000,
    image: "/garments/kaftan.jpg",
    blurb: "Breezy, regal, effortless. Sand tones with dark brown chest embroidery.",
    category: "Men",
  },
  {
    slug: "ankara-jumpsuit",
    name: "Ankara Jumpsuit",
    title: "Women's Ankara jumpsuit",
    priceNaira: 52000,
    image: "/garments/ankara-jumpsuit.jpg",
    blurb: "One piece, whole outfit sorted. Green and gold print, wide-leg ease.",
    category: "Women",
  },
  {
    slug: "dashiki-tunic",
    name: "Dashiki Tunic",
    title: "Dashiki tunic top",
    priceNaira: 24000,
    image: "/garments/dashiki-tunic.jpg",
    blurb: "The classic. Bold embroidery at the neckline, colour for days.",
    category: "Unisex",
  },
  {
    slug: "aso-oke-set",
    name: "Aso Oke Two-Piece — Champagne",
    title: "Aso Oke woven two-piece outfit",
    priceNaira: 88000,
    image: "/garments/aso-oke-set.jpg",
    blurb: "Handwoven champagne-gold Aso Oke with a peplum cut. Owambe royalty.",
    category: "Women",
  },
  {
    slug: "boubou-gown",
    name: "Boubou Gown — Teal",
    title: "Flowing boubou gown",
    priceNaira: 64000,
    image: "/garments/boubou-gown.jpg",
    blurb: "Flowing teal with a whisper of gold at the neck. Moves like water.",
    category: "Women",
  },
  {
    slug: "sequin-gown",
    name: "Gold Sequin Evening Gown",
    title: "Gold sequin evening gown",
    priceNaira: 110000,
    image: "/garments/sequin-gown.jpg",
    blurb: "Head-to-toe shimmer. The gown the whole room remembers.",
    category: "Women",
  },
  {
    slug: "isiagu-tunic",
    name: "Isiagu Tunic — Lion Head",
    title: "Isiagu tunic with lion head embroidery",
    priceNaira: 48000,
    image: "/garments/isiagu-tunic.jpg",
    blurb: "Black velvet-rich cloth, gold lion head on the chest. Igbo royalty, worn easy.",
    category: "Men",
  },
  {
    slug: "adire-hoodie",
    name: "Adire Hoodie",
    title: "Adire tie-dye hoodie",
    priceNaira: 30000,
    image: "/garments/adire-hoodie.jpg",
    blurb: "Street comfort meets hand-dyed indigo batik. Your new everyday favourite.",
    category: "Unisex",
  },
  {
    slug: "ankara-palazzo-set",
    name: "Ankara Palazzo Set",
    title: "Women's Ankara palazzo two-piece set",
    priceNaira: 46000,
    image: "/garments/ankara-palazzo-set.jpg",
    blurb: "Purple and orange print, wide-leg flow. Two pieces, endless compliments.",
    category: "Women",
  },
  {
    slug: "velvet-iro-buba",
    name: "Velvet Iro & Buba — Burgundy",
    title: "Velvet iro and buba outfit",
    priceNaira: 70000,
    image: "/garments/velvet-iro-buba.jpg",
    blurb: "Deep burgundy velvet, the classic Yoruba silhouette. Soft power.",
    category: "Women",
  },
  {
    slug: "grand-boubou-blue",
    name: "Grand Boubou — Royal Blue",
    title: "Royal blue grand boubou robe",
    priceNaira: 98000,
    image: "/garments/grand-boubou-blue.jpg",
    blurb: "Royal blue sweep with silver at the neck. Enter like you own the hall.",
    category: "Men",
  },
  {
    slug: "denim-ankara-jacket",
    name: "Denim × Ankara Jacket",
    title: "Denim jacket with Ankara panels",
    priceNaira: 35000,
    image: "/garments/denim-ankara-jacket.jpg",
    blurb: "Classic denim, ankara fire on the chest and sleeves. Best of both worlds.",
    category: "Unisex",
  },
  {
    slug: "kente-wrap-dress",
    name: "Kente Wrap Dress",
    title: "Kente cloth wrap dress",
    priceNaira: 58000,
    image: "/garments/kente-wrap-dress.jpg",
    blurb: "Heritage geometry, tied at the waist. Knee-length and ready for anything.",
    category: "Women",
  },
  {
    slug: "ankara-shirt",
    name: "Ankara Short-Sleeve Shirt",
    title: "Men's Ankara short-sleeve shirt",
    priceNaira: 22000,
    image: "/garments/ankara-shirt.jpg",
    blurb: "Bold yellow and black print, cut relaxed. Friday energy, any day.",
    category: "Men",
  },
  {
    slug: "ankara-sweatshirt",
    name: "Ankara Panel Sweatshirt",
    title: "Sweatshirt with Ankara chest panel",
    priceNaira: 26000,
    image: "/garments/ankara-sweatshirt.jpg",
    blurb: "Grey crewneck with an ankara chest panel. Quiet, then loud.",
    category: "Unisex",
  },
  {
    slug: "ankara-skater-dress",
    name: "Ankara Skater Dress",
    title: "Ankara skater dress",
    priceNaira: 32000,
    image: "/garments/ankara-skater-dress.jpg",
    blurb: "Pink and blue print with a flared skirt made for spinning. Pure joy.",
    category: "Women",
  },
  {
    slug: "ankara-offshoulder-blouse",
    name: "Ankara Off-Shoulder Blouse",
    title: "Women's off-shoulder Ankara blouse",
    priceNaira: 19000,
    image: "/garments/ankara-offshoulder-blouse.jpg",
    blurb: "Turquoise and orange, ruffled off the shoulder. Sunshine, tailored.",
    category: "Women",
  },
];

export function formatNaira(n: number): string {
  return "₦" + n.toLocaleString("en-NG");
}

export function getGarment(slug: string): Garment | undefined {
  return GARMENTS.find((g) => g.slug === slug);
}

/** WhatsApp number that receives TryAm orders (international format, no +). Set by Dammy, Dec 6, 2026. */
export const ORDER_WHATSAPP = "2348131112807";

export function orderLink(garment: Garment): string {
  const text =
    `Hello TryAm! I just tried on the ${garment.name} (${formatNaira(garment.priceNaira)}) ` +
    `on your site and I would like to order it.`;
  return `https://wa.me/${ORDER_WHATSAPP}?text=${encodeURIComponent(text)}`;
}
