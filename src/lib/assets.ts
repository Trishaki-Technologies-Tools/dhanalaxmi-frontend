export const R2_PUBLIC_URL = (
  (import.meta.env["VITE_R2_PUBLIC_URL"] as string) ||
  "https://pub-51a7bb4d9a174e2383db26f666d1e2a5.r2.dev"
).replace(/\/+$/, "");

export function r2Asset(key: string): string {
  const cleanKey = key.replace(/^\/+/, "");
  return `${R2_PUBLIC_URL}/${cleanKey}`;
}

export const R2_LEGACY_ASSET_MAP: Record<string, string> = {
  "logo.webp": "website-assets/navbar-logo.webp",
  "logo-white.webp": "website-assets/logo-white.webp",
  "image.png": "website-assets/navbar-logo.webp",
  "logo.png": "website-assets/navbar-logo.webp",
  "logo-white.png": "website-assets/logo-white.webp",
  "cat-bracelets.jpg": "website-assets/1787214301271-cat-bracelets.jpg",
  "cat-chains.jpg": "website-assets/1787214302447-cat-chains.jpg",
  "cat-earrings.jpg": "website-assets/1787214303318-cat-earrings.jpg",
  "cat-idols.jpg": "website-assets/1787214304571-cat-idols.jpg",
  "cat-pendants.jpg": "website-assets/1787214305440-cat-pendants.jpg",
  "cat-rings.jpg": "website-assets/1787214306386-cat-rings.jpg",
  "craft.jpg": "website-assets/1787214307298-craft.jpg",
  "editorial-hands.jpg": "website-assets/1787214308097-editorial-hands.jpg",
  "editorial-portrait.jpg": "website-assets/1787214308920-editorial-portrait.jpg",
  "hero-cinematic.jpg": "website-assets/1787214309877-hero-cinematic.jpg",
  "hero-earrings.jpg": "website-assets/1787214310962-hero-earrings.jpg",
  "hero-model.jpg": "website-assets/1787214311738-hero-model.jpg",
  "hero-silver.jpg": "website-assets/1787214312450-hero-silver.jpg",
  "p-bracelets-1.jpg": "products/1787214313478-p-bracelets-1.jpg",
  "p-bracelets-2.jpg": "products/1787214314310-p-bracelets-2.jpg",
  "p-bracelets-3.jpg": "products/1787214315027-p-bracelets-3.jpg",
  "p-bracelets-4.jpg": "products/1787214315872-p-bracelets-4.jpg",
  "p-bracelets-5.jpg": "products/1787214316878-p-bracelets-5.jpg",
  "p-bracelets-6.jpg": "products/1787214317583-p-bracelets-6.jpg",
  "p-chains-1.jpg": "products/1787214318298-p-chains-1.jpg",
  "p-chains-2.jpg": "products/1787214319120-p-chains-2.jpg",
  "p-chains-3.jpg": "products/1787214319966-p-chains-3.jpg",
  "p-chains-4.jpg": "products/1787214320748-p-chains-4.jpg",
  "p-chains-5.jpg": "products/1787214321917-p-chains-5.jpg",
  "p-chains-6.jpg": "products/1787214322683-p-chains-6.jpg",
  "p-earrings-1.jpg": "products/1787214323485-p-earrings-1.jpg",
  "p-earrings-2.jpg": "products/1787214324207-p-earrings-2.jpg",
  "p-earrings-3.jpg": "products/1787214325356-p-earrings-3.jpg",
  "p-earrings-4.jpg": "products/1787214326111-p-earrings-4.jpg",
  "p-earrings-5.jpg": "products/1787214326840-p-earrings-5.jpg",
  "p-earrings-6.jpg": "products/1787214327645-p-earrings-6.jpg",
  "p-kada-1.jpg": "products/1787214328782-p-kada-1.jpg",
  "p-kada-2.jpg": "products/1787214329533-p-kada-2.jpg",
  "p-kada-3.jpg": "products/1787214330344-p-kada-3.jpg",
  "p-kada-4.jpg": "products/1787214331252-p-kada-4.jpg",
  "p-kada-5.jpg": "products/1787214331947-p-kada-5.jpg",
  "p-payal-1.jpg": "products/1787214332773-p-payal-1.jpg",
  "p-payal-2.jpg": "products/1787214333597-p-payal-2.jpg",
  "p-payal-3.jpg": "products/1787214334540-p-payal-3.jpg",
  "p-payal-4.jpg": "products/1787214335371-p-payal-4.jpg",
  "p-payal-5.jpg": "products/1787214336212-p-payal-5.jpg",
  "p-pendants-1.jpg": "products/1787214336963-p-pendants-1.jpg",
  "p-pendants-2.jpg": "products/1787214337677-p-pendants-2.jpg",
  "p-pendants-3.jpg": "products/1787214338492-p-pendants-3.jpg",
  "p-pendants-4.jpg": "products/1787214339273-p-pendants-4.jpg",
  "p-pendants-5.jpg": "products/1787214340097-p-pendants-5.jpg",
  "p-pendants-6.jpg": "products/1787214340864-p-pendants-6.jpg",
  "p-rings-1.jpg": "products/1787214341656-p-rings-1.jpg",
  "p-rings-2.jpg": "products/1787214342495-p-rings-2.jpg",
  "p-rings-3.jpg": "products/1787214343179-p-rings-3.jpg",
  "p-rings-4.jpg": "products/1787214344010-p-rings-4.jpg",
  "p-rings-5.jpg": "products/1787214344840-p-rings-5.jpg",
  "p-rings-6.jpg": "products/1787214345783-p-rings-6.jpg",
};

const LEGACY_R2_PREFIX_RE = /^https?:\/\/pub-942d3ce481d44239b1d6082803b50b4c\.r2\.dev\//i;

/** Resolve an explicit URL, R2 folder key, or legacy asset filename to a Cloudflare R2 URL. */
export function resolveR2AssetUrl(
  raw: string | undefined | null,
  defaultFolder: "products" | "website-assets" | "app-assets",
): string {
  if (!raw) return "";
  const trimmed = raw.trim().replace(/^["']|["']$/g, "");
  if (LEGACY_R2_PREFIX_RE.test(trimmed)) {
    const key = trimmed.replace(LEGACY_R2_PREFIX_RE, "");
    return r2Asset(key);
  }
  if (!trimmed || trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("data:")) {
    return trimmed;
  }
  const cleanKey = trimmed.replace(/^\/+/, "");
  if (cleanKey.startsWith("assets/")) {
    const filename = cleanKey.slice("assets/".length);
    const mapped = R2_LEGACY_ASSET_MAP[filename];
    return r2Asset(mapped ?? `${defaultFolder}/${filename}`);
  }
  if (/^(products|website-assets|app-assets)\//.test(cleanKey)) {
    return r2Asset(cleanKey);
  }
  const mapped = R2_LEGACY_ASSET_MAP[cleanKey];
  return r2Asset(mapped ?? `${defaultFolder}/${cleanKey}`);
}
