import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Resolves to backend/ regardless of whether started from repo root or backend/
const BACKEND_ROOT = path.resolve(__dirname, "../..");

function loadEnvironment(): void {
  const nodeEnv = (process.env.NODE_ENV || "development").toLowerCase();
  const isProd = nodeEnv === "production" || process.env.APP_ENV === "production";

  const preferredFile = isProd ? "prod.env" : "local.env";
  const fallbackModeFile = isProd ? "local.env" : "prod.env";

  const candidatePaths = [
    process.env.ENV_FILE,
    path.resolve(BACKEND_ROOT, preferredFile),
    path.resolve(BACKEND_ROOT, `.env.${isProd ? "production" : "local"}`),
    path.resolve(BACKEND_ROOT, ".env"),
    path.resolve(process.cwd(), preferredFile),
    path.resolve(process.cwd(), `.env.${isProd ? "production" : "local"}`),
    path.resolve(process.cwd(), ".env"),
    path.resolve(BACKEND_ROOT, fallbackModeFile),
  ].filter(Boolean) as string[];

  for (const candidate of candidatePaths) {
    if (fs.existsSync(candidate)) {
      dotenv.config({ path: candidate });
      console.log(`[Backend Env] Loaded configuration from: ${candidate} (NODE_ENV=${nodeEnv})`);
      return;
    }
  }

  dotenv.config();
  console.log(`[Backend Env] Default dotenv loaded (NODE_ENV=${nodeEnv})`);
}

loadEnvironment();
