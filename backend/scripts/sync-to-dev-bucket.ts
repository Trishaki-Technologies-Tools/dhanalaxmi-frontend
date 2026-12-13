import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(process.cwd(), "local.env") });
dotenv.config();

const accountId = (process.env.R2_ACCOUNT_ID || "").trim();
const accessKeyId = (process.env.R2_ACCESS_KEY_ID || "").trim();
const secretAccessKey = (process.env.R2_SECRET_ACCESS_KEY || "").trim();
const targetBucket = (process.env.R2_BUCKET_NAME || "dhanalaxmi-jewellers-dev").trim();
const backupDir = path.resolve(process.cwd(), "r2-backup");

console.log("=========================================");
console.log("Uploading Local Backup to Cloudflare R2 Dev Bucket");
console.log(`Target Bucket: ${targetBucket}`);
console.log(`Backup Folder: ${backupDir}`);
console.log("=========================================\n");

const s3Client = new S3Client({
  region: "auto",
  endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
  credentials: { accessKeyId, secretAccessKey },
});

function getAllFiles(dir: string, baseDir: string = dir): string[] {
  let results: string[] = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getAllFiles(fullPath, baseDir));
    } else {
      results.push(path.relative(baseDir, fullPath).replace(/\\/g, "/"));
    }
  }
  return results;
}

function getMimeType(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  switch (ext) {
    case ".png": return "image/png";
    case ".jpg":
    case ".jpeg": return "image/jpeg";
    case ".webp": return "image/webp";
    case ".svg": return "image/svg+xml";
    case ".gif": return "image/gif";
    default: return "application/octet-stream";
  }
}

async function uploadAll() {
  if (!fs.existsSync(backupDir)) {
    console.error(`❌ Backup directory not found at: ${backupDir}`);
    process.exit(1);
  }

  const files = getAllFiles(backupDir);
  console.log(`Found ${files.length} files to upload.\n`);

  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < files.length; i++) {
    const relativeKey = files[i];
    const fullPath = path.join(backupDir, relativeKey);
    const fileBuffer = fs.readFileSync(fullPath);
    const mimeType = getMimeType(relativeKey);

    console.log(`[${i + 1}/${files.length}] Uploading '${relativeKey}' to '${targetBucket}'...`);

    try {
      await s3Client.send(
        new PutObjectCommand({
          Bucket: targetBucket,
          Key: relativeKey,
          Body: fileBuffer,
          ContentType: mimeType,
        })
      );
      successCount++;
      console.log(`   ✅ Uploaded!`);
    } catch (err: any) {
      console.error(`   ❌ Failed: ${err.message}`);
      failCount++;
    }
  }

  console.log("\n=========================================");
  console.log("Upload Complete!");
  console.log(`Total: ${files.length} | Success: ${successCount} | Failed: ${failCount}`);
  console.log("=========================================\n");
}

uploadAll().catch(console.error);
