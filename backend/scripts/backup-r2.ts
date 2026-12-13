import { S3Client, ListObjectsV2Command, GetObjectCommand } from "@aws-sdk/client-s3";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(process.cwd(), "local.env") });
dotenv.config();

const accountId = (process.env.R2_ACCOUNT_ID || "").trim();
const accessKeyId = (process.env.R2_ACCESS_KEY_ID || "").trim();
const secretAccessKey = (process.env.R2_SECRET_ACCESS_KEY || "").trim();
const sourceBucket = "dhanalaxmi";
const backupDir = path.resolve(process.cwd(), "r2-backup");

console.log("Downloading all files from Cloudflare R2 'dhanalaxmi' bucket to local backup...");

if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true });
}

const s3Client = new S3Client({
  region: "auto",
  endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
  credentials: { accessKeyId, secretAccessKey },
});

async function downloadAll() {
  const listRes = await s3Client.send(new ListObjectsV2Command({ Bucket: sourceBucket }));
  const objects = listRes.Contents || [];
  console.log(`Found ${objects.length} objects.`);

  let downloaded = 0;
  for (const obj of objects) {
    if (!obj.Key) continue;
    const destPath = path.join(backupDir, obj.Key);
    const dir = path.dirname(destPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const getRes = await s3Client.send(new GetObjectCommand({ Bucket: sourceBucket, Key: obj.Key }));
    const stream = getRes.Body as any;
    const chunks: any[] = [];
    for await (const chunk of stream) chunks.push(chunk);
    fs.writeFileSync(destPath, Buffer.concat(chunks));
    downloaded++;
    console.log(`[${downloaded}/${objects.length}] Saved: ${obj.Key} (${obj.Size} bytes)`);
  }

  console.log(`\n🎉 Successfully downloaded all ${downloaded} files into ${backupDir}!`);
}

downloadAll().catch(console.error);
