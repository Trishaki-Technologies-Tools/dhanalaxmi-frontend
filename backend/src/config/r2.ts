import "./env.js";
import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";

export const R2_FOLDERS = ["products", "website-assets", "app-assets"] as const;
export type R2Folder = (typeof R2_FOLDERS)[number];

const FOLDER_ALIASES: Record<string, R2Folder> = {
  products: "products",
  product: "products",
  "website-assets": "website-assets",
  website_assets: "website-assets",
  website: "website-assets",
  banners: "website-assets",
  banner: "website-assets",
  promos: "website-assets",
  promo: "website-assets",
  categories: "website-assets",
  category: "website-assets",
  "app-assets": "app-assets",
  app_assets: "app-assets",
  app: "app-assets",
};

/**
 * Resolves any requested upload folder name into one of the canonical R2 bucket folders.
 */
export function resolveR2Folder(input?: unknown): R2Folder {
  if (typeof input !== "string") return "products";
  const normalized = input.trim().toLowerCase().replace(/^\/+|\/+$/g, "");
  return FOLDER_ALIASES[normalized] ?? "products";
}

const getR2Client = () => {
  const accountId = (process.env.R2_ACCOUNT_ID || "").trim();
  const accessKeyId = (process.env.R2_ACCESS_KEY_ID || "").trim();
  const secretAccessKey = (process.env.R2_SECRET_ACCESS_KEY || "").trim();

  return new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });
};

export interface R2UploadResult {
  url: string;
  key: string;
  folder: R2Folder;
}

export const uploadObjectToR2 = async (
  fileBuffer: Buffer,
  fileName: string,
  mimeType: string,
  folderInput?: unknown
): Promise<R2UploadResult> => {
  const accountId = (process.env.R2_ACCOUNT_ID || "").trim();
  const bucketName = (process.env.R2_BUCKET_NAME || "dhanalaxmi-jewellers").trim();
  const publicDomain = (process.env.R2_PUBLIC_DOMAIN || "").trim();

  const folder = resolveR2Folder(folderInput);
  const safeName = fileName.replace(/[^a-zA-Z0-9.-]/g, "_");
  const uniqueKey = `${folder}/${Date.now()}-${safeName}`;

  const client = getR2Client();

  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: uniqueKey,
    Body: fileBuffer,
    ContentType: mimeType,
  });

  await client.send(command);

  const cleanDomain = publicDomain.endsWith("/") ? publicDomain.slice(0, -1) : publicDomain;
  const url = cleanDomain
    ? `${cleanDomain}/${uniqueKey}`
    : `https://${bucketName}.${accountId}.r2.cloudflarestorage.com/${uniqueKey}`;

  return { url, key: uniqueKey, folder };
};

export const uploadToR2 = async (
  fileBuffer: Buffer,
  fileName: string,
  mimeType: string,
  folderInput?: unknown
): Promise<string> => {
  const { url } = await uploadObjectToR2(fileBuffer, fileName, mimeType, folderInput);
  return url;
};

export const deleteFromR2 = async (fileKeyOrUrl: string): Promise<void> => {
  const bucketName = (process.env.R2_BUCKET_NAME || "dhanalaxmi-jewellers").trim();
  const client = getR2Client();

  let key = fileKeyOrUrl.trim();
  if (key.startsWith("http://") || key.startsWith("https://")) {
    try {
      key = new URL(key).pathname.replace(/^\/+/, "");
    } catch {
      /* keep raw string */
    }
  }

  const command = new DeleteObjectCommand({
    Bucket: bucketName,
    Key: key,
  });

  await client.send(command);
};
