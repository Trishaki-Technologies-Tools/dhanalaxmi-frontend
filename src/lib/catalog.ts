import { r2Asset } from "@/lib/assets";

const rings = r2Asset("website-assets/1787214306386-cat-rings.jpg");
const chains = r2Asset("website-assets/1787214302447-cat-chains.jpg");
const earrings = r2Asset("website-assets/1787214303318-cat-earrings.jpg");
const bracelets = r2Asset("website-assets/1787214301271-cat-bracelets.jpg");
const pendants = r2Asset("website-assets/1787214305440-cat-pendants.jpg");
const idols = r2Asset("website-assets/1787214304571-cat-idols.jpg");

const pRing1 = r2Asset("products/1787214341656-p-rings-1.jpg");
const pRing2 = r2Asset("products/1787214342495-p-rings-2.jpg");
const pRing3 = r2Asset("products/1787214343179-p-rings-3.jpg");
const pRing4 = r2Asset("products/1787214344010-p-rings-4.jpg");
const pRing5 = r2Asset("products/1787214344840-p-rings-5.jpg");
const pRing6 = r2Asset("products/1787214345783-p-rings-6.jpg");
const pChain1 = r2Asset("products/1787214318298-p-chains-1.jpg");
const pChain2 = r2Asset("products/1787214319120-p-chains-2.jpg");
const pChain3 = r2Asset("products/1787214319966-p-chains-3.jpg");
const pChain4 = r2Asset("products/1787214320748-p-chains-4.jpg");
const pChain5 = r2Asset("products/1787214321917-p-chains-5.jpg");
const pChain6 = r2Asset("products/1787214322683-p-chains-6.jpg");
const pBrac1 = r2Asset("products/1787214313478-p-bracelets-1.jpg");
const pBrac2 = r2Asset("products/1787214314310-p-bracelets-2.jpg");
const pBrac3 = r2Asset("products/1787214315027-p-bracelets-3.jpg");
const pBrac4 = r2Asset("products/1787214315872-p-bracelets-4.jpg");
const pBrac5 = r2Asset("products/1787214316878-p-bracelets-5.jpg");
const pBrac6 = r2Asset("products/1787214317583-p-bracelets-6.jpg");
const pEar1 = r2Asset("products/1787214323485-p-earrings-1.jpg");
const pEar2 = r2Asset("products/1787214324207-p-earrings-2.jpg");
const pEar3 = r2Asset("products/1787214325356-p-earrings-3.jpg");
const pEar4 = r2Asset("products/1787214326111-p-earrings-4.jpg");
const pEar5 = r2Asset("products/1787214326840-p-earrings-5.jpg");
const pEar6 = r2Asset("products/1787214327645-p-earrings-6.jpg");
const pPen1 = r2Asset("products/1787214336963-p-pendants-1.jpg");
const pPen2 = r2Asset("products/1787214337677-p-pendants-2.jpg");
const pPen3 = r2Asset("products/1787214338492-p-pendants-3.jpg");
const pPen4 = r2Asset("products/1787214339273-p-pendants-4.jpg");
const pPen5 = r2Asset("products/1787214340097-p-pendants-5.jpg");
const pPen6 = r2Asset("products/1787214340864-p-pendants-6.jpg");
const pKada1 = r2Asset("products/1787214328782-p-kada-1.jpg");
const pKada2 = r2Asset("products/1787214329533-p-kada-2.jpg");
const pKada3 = r2Asset("products/1787214330344-p-kada-3.jpg");
const pKada4 = r2Asset("products/1787214331252-p-kada-4.jpg");
const pKada5 = r2Asset("products/1787214331947-p-kada-5.jpg");
const pPayal1 = r2Asset("products/1787214332773-p-payal-1.jpg");
const pPayal2 = r2Asset("products/1787214333597-p-payal-2.jpg");
const pPayal3 = r2Asset("products/1787214334540-p-payal-3.jpg");
const pPayal4 = r2Asset("products/1787214335371-p-payal-4.jpg");
const pPayal5 = r2Asset("products/1787214336212-p-payal-5.jpg");

export const categoryImages = { rings, chains, earrings, bracelets, pendants, idols };

export type Category = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
};

export const categories: Category[] = [
  { slug: "rings", name: "Silver Rings", tagline: "Handmade silver rings", image: rings },
  { slug: "chains", name: "Silver Chains", tagline: "Daily wear silver chains", image: chains },
  { slug: "bracelets", name: "Bracelets", tagline: "Made for your wrist", image: bracelets },
  { slug: "kada", name: "Kada", tagline: "Strong pure silver", image: pKada1 },
  { slug: "payal", name: "Payal", tagline: "Traditional silver payal", image: pPayal1 },
  { slug: "anklets", name: "Anklets", tagline: "Light & easy to wear", image: bracelets },
  { slug: "pendants", name: "Pendants", tagline: "Everyday & festive designs", image: pendants },
  { slug: "earrings", name: "Earrings", tagline: "Light & bright shine", image: earrings },
  { slug: "idols", name: "Silver Idols", tagline: "Puja & god idols", image: idols },
  { slug: "gifting", name: "Gift Collection", tagline: "Gift-packed with care", image: pendants },
  { slug: "temple", name: "Temple Collection", tagline: "Traditional temple style", image: idols },
  { slug: "wedding", name: "Wedding Collection", tagline: "For weddings & special days", image: rings },
];

export type Product = {
  id?: number;
  slug: string;
  name: string;
  category: string;
  categoryLabel: string;
  price: number;
  mrp: number;
  makingCharges?: number;
  image: string;
  weight: number;
  metal: string;
  occasion: string;
  collection: string;
  badge?: string | undefined;
  rating: number;
  reviews: number;
  stock: number;
  popularity: number;
  description: string;
};

const base: Array<[string, string, string, number, number, string, number, string, string?]> = [
  // Bracelets
  ["Nithya Cuff Bracelet", "bracelets", "Bracelets", 5990, 7200, pBrac1, 14.8, "Everyday", "Most Loved"],
  ["Mira Charm Bracelet", "bracelets", "Bracelets", 4490, 5400, pBrac2, 11.2, "Gifting"],
  ["Ira Braided Bracelet", "bracelets", "Bracelets", 3890, 4700, pBrac3, 9.6, "Everyday"],
  ["Saanvi Beaded Bangle", "bracelets", "Bracelets", 4190, 5100, pBrac4, 10.4, "Festive", "New"],
  ["Diya Line Bracelet", "bracelets", "Bracelets", 7490, 8900, pBrac5, 13.1, "Wedding", "Trending"],
  ["Aria Bar Link Bracelet", "bracelets", "Bracelets", 3290, 3900, pBrac6, 8.2, "Everyday"],
  // Chains
  ["Kanaka Link Chain", "chains", "Silver Chains", 6890, 8400, pChain1, 18.4, "Everyday", "Trending"],
  ["Samrat Curb Chain", "chains", "Silver Chains", 8490, 9900, pChain2, 26.3, "Wedding"],
  ["Nira Fine Box Chain", "chains", "Silver Chains", 3590, 4300, pChain3, 7.8, "Everyday", "New"],
  ["Veda Rope Chain", "chains", "Silver Chains", 7290, 8600, pChain4, 21.5, "Festive"],
  ["Arjun Figaro Chain", "chains", "Silver Chains", 6490, 7700, pChain5, 19.2, "Everyday"],
  ["Rohan Snake Chain", "chains", "Silver Chains", 5890, 7000, pChain6, 16.4, "Gifting"],
  // Rings
  ["Aarohi Eternity Band", "rings", "Silver Rings", 4290, 5200, pRing1, 6.2, "Wedding", "Most Loved"],
  ["Vaidehi Stackable Ring", "rings", "Silver Rings", 2190, 2700, pRing2, 3.1, "Everyday", "New"],
  ["Kavya Bridal Ring Set", "rings", "Silver Rings", 11900, 14500, pRing3, 15.4, "Wedding", "Trending"],
  ["Advik Signet Ring", "rings", "Silver Rings", 5490, 6500, pRing4, 9.8, "Everyday"],
  ["Riya Twisted Rope Ring", "rings", "Silver Rings", 2790, 3400, pRing5, 4.0, "Gifting"],
  ["Anvi Engraved Band", "rings", "Silver Rings", 3490, 4200, pRing6, 5.6, "Festive"],
  // Earrings
  ["Meera Teardrop Earrings", "earrings", "Earrings", 3450, 4100, pEar1, 5.1, "Festive", "Most Loved"],
  ["Tara Hoop Earrings", "earrings", "Earrings", 2790, 3300, pEar2, 4.2, "Everyday"],
  ["Nyra Solitaire Studs", "earrings", "Earrings", 2290, 2800, pEar3, 2.6, "Everyday", "New"],
  ["Reva Temple Jhumkas", "earrings", "Earrings", 6890, 8200, pEar4, 12.8, "Temple", "Trending"],
  ["Kiara Huggie Hoops", "earrings", "Earrings", 1990, 2400, pEar5, 2.2, "Everyday"],
  ["Saira Pearl Drops", "earrings", "Earrings", 3990, 4700, pEar6, 4.8, "Gifting"],
  // Pendants
  ["Ishira Solitaire Pendant", "pendants", "Pendants", 4590, 5500, pPen1, 5.8, "Gifting", "Most Loved"],
  ["Rudra Temple Pendant", "pendants", "Pendants", 2890, 3600, pPen2, 4.4, "Temple", "New"],
  ["Anika Heart Pendant", "pendants", "Pendants", 2490, 3000, pPen3, 3.6, "Gifting"],
  ["Ojas Engraved Locket", "pendants", "Pendants", 5290, 6300, pPen4, 8.4, "Festive"],
  ["Neel Minimal Bar Pendant", "pendants", "Pendants", 2190, 2600, pPen5, 3.0, "Everyday"],
  ["Chandra Moon Pendant", "pendants", "Pendants", 3390, 4000, pPen6, 4.6, "Festive", "Trending"],
  // Other
  ["Laxmi Devotional Idol", "idols", "Silver Idols", 18900, 22500, idols, 96.0, "Gifting"],
  ["Anaya Rope Anklet", "anklets", "Anklets", 3990, 4800, bracelets, 12.6, "Festive"],
  // Kada
  ["Veer Classic Silver Kada", "kada", "Kada", 8990, 10800, pKada1, 42.5, "Everyday", "Most Loved"],
  ["Shivaya Temple Kada", "kada", "Kada", 11900, 14200, pKada2, 56.2, "Temple", "Trending"],
  ["Rudraksh Rope Kada", "kada", "Kada", 7490, 8900, pKada3, 34.8, "Everyday"],
  ["Bhairav Hammered Kada", "kada", "Kada", 9890, 11800, pKada4, 46.4, "Festive", "New"],
  ["Simha Tiger Kada", "kada", "Kada", 13900, 16500, pKada5, 62.0, "Wedding"],
  // Payal
  ["Ghungroo Bell Payal", "payal", "Payal", 5490, 6600, pPayal1, 24.6, "Festive", "Most Loved"],
  ["Nitya Fine Chain Payal", "payal", "Payal", 3290, 3900, pPayal2, 11.8, "Everyday", "New"],
  ["Meenal Oxidised Payal", "payal", "Payal", 4290, 5100, pPayal3, 16.4, "Festive"],
  ["Vadhu Bridal Payal", "payal", "Payal", 8490, 10200, pPayal4, 32.5, "Wedding", "Trending"],
  ["Tara Star Charm Payal", "payal", "Payal", 3990, 4700, pPayal5, 14.2, "Gifting"],
];

export const products: Product[] = base.map(
  ([name, category, categoryLabel, price, mrp, image, weight, occasion, badge], i) => ({
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name,
    category,
    categoryLabel,
    price,
    mrp,
    makingCharges: Math.floor(Math.random() * 21) + 40,
    image,
    weight,
    metal: "925 Pure Silver",
    occasion,
    collection: occasion === "Temple" ? "Temple" : occasion === "Wedding" ? "Wedding" : "Classic",
    badge,
    rating: 4.6 + ((i % 4) * 0.1),
    reviews: 38 + i * 17,
    stock: i % 7 === 0 ? 3 : 24,
    popularity: 100 - i * 4,
    description:
      "Made in 925 BIS hallmarked pure silver and hand-polished in 14 steps with an anti-tarnish finish that keeps its bright shine for years.",
  }),
);

export const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);