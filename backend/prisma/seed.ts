import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categories = [
  { slug: "rings", name: "Silver Rings", tagline: "Handmade silver rings" },
  { slug: "chains", name: "Silver Chains", tagline: "Daily wear silver chains" },
  { slug: "bracelets", name: "Bracelets", tagline: "Made for your wrist" },
  { slug: "kada", name: "Kada", tagline: "Strong pure silver" },
  { slug: "payal", name: "Payal", tagline: "Traditional silver payal" },
  { slug: "anklets", name: "Anklets", tagline: "Light & easy to wear" },
  { slug: "pendants", name: "Pendants", tagline: "Everyday & festive designs" },
  { slug: "earrings", name: "Earrings", tagline: "Light & bright shine" },
  { slug: "idols", name: "Silver Idols", tagline: "Puja & god idols" },
];

const R2_PUBLIC_URL = (
  process.env.R2_PUBLIC_DOMAIN || "https://pub-51a7bb4d9a174e2383db26f666d1e2a5.r2.dev"
).replace(/\/+$/, "");

const products = [
  {
    name: "Nithya Cuff Bracelet",
    slug: "nithya-cuff-bracelet",
    categorySlug: "bracelets",
    categoryLabel: "Bracelets",
    price: 5990,
    mrp: 7200,
    image: `${R2_PUBLIC_URL}/products/1787214313478-p-bracelets-1.jpg`,
    weight: 14.8,
    occasion: "Everyday",
    collection: "Classic",
    badge: "Most Loved",
    description: "Made in 925 BIS hallmarked pure silver and hand-polished in 14 steps.",
  },
  {
    name: "Aarohi Eternity Band",
    slug: "aarohi-eternity-band",
    categorySlug: "rings",
    categoryLabel: "Silver Rings",
    price: 4290,
    mrp: 5200,
    image: `${R2_PUBLIC_URL}/products/1787214341656-p-rings-1.jpg`,
    weight: 6.2,
    occasion: "Wedding",
    collection: "Wedding",
    badge: "Most Loved",
    description: "Made in 925 BIS hallmarked pure silver and hand-polished in 14 steps.",
  },
  {
    name: "Kanaka Link Chain",
    slug: "kanaka-link-chain",
    categorySlug: "chains",
    categoryLabel: "Silver Chains",
    price: 6890,
    mrp: 8400,
    image: `${R2_PUBLIC_URL}/products/1787214318298-p-chains-1.jpg`,
    weight: 18.4,
    occasion: "Everyday",
    collection: "Classic",
    badge: "Trending",
    description: "Made in 925 BIS hallmarked pure silver and hand-polished in 14 steps.",
  },
  {
    name: "Veer Classic Silver Kada",
    slug: "veer-classic-silver-kada",
    categorySlug: "kada",
    categoryLabel: "Kada",
    price: 8990,
    mrp: 10800,
    image: `${R2_PUBLIC_URL}/products/1787214328782-p-kada-1.jpg`,
    weight: 42.5,
    occasion: "Everyday",
    collection: "Classic",
    badge: "Most Loved",
    description: "Made in 925 BIS hallmarked pure silver and hand-polished in 14 steps.",
  },
  {
    name: "Ghungroo Bell Payal",
    slug: "ghungroo-bell-payal",
    categorySlug: "payal",
    categoryLabel: "Payal",
    price: 5490,
    mrp: 6600,
    image: `${R2_PUBLIC_URL}/products/1787214332773-p-payal-1.jpg`,
    weight: 24.6,
    occasion: "Festive",
    collection: "Classic",
    badge: "Most Loved",
    description: "Made in 925 BIS hallmarked pure silver and hand-polished in 14 steps.",
  },
  {
    name: "Laxmi Devotional Idol",
    slug: "laxmi-devotional-idol",
    categorySlug: "idols",
    categoryLabel: "Silver Idols",
    price: 18900,
    mrp: 22500,
    image: `${R2_PUBLIC_URL}/website-assets/1787214304571-cat-idols.jpg`,
    weight: 96.0,
    occasion: "Gifting",
    collection: "Temple",
    badge: "Puja Special",
    description: "Made in 925 BIS hallmarked pure silver for temple and home puja.",
  },
];

async function main() {
  console.log("🌱 Starting Database Seed...");

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
  }

  for (const prod of products) {
    await prisma.product.upsert({
      where: { slug: prod.slug },
      update: prod,
      create: prod,
    });
  }

  console.log("✅ Database Seed Completed Successfully!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
