import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const mode = (process.argv[2] || "").toLowerCase().trim();

if (!["local", "prod"].includes(mode)) {
  console.error("❌ Invalid mode specified.");
  console.log("Usage: node scripts/switch-env.js <local|prod>");
  console.log("   or: npm run env:local");
  console.log("       npm run env:prod");
  process.exit(1);
}

const envFileName = `${mode}.env`;

const tasks = [
  {
    name: "Frontend",
    src: path.join(rootDir, envFileName),
    dest: path.join(rootDir, ".env"),
  },
  {
    name: "Backend",
    src: path.join(rootDir, "backend", envFileName),
    dest: path.join(rootDir, "backend", ".env"),
  },
];

console.log(`\n🔄 Switching active environment to [${mode.toUpperCase()}] mode...\n`);

let success = true;

for (const task of tasks) {
  if (fs.existsSync(task.src)) {
    fs.copyFileSync(task.src, task.dest);
    console.log(` ✅ ${task.name}: Copied '${envFileName}' -> '.env'`);
  } else {
    console.warn(` ⚠️  ${task.name}: Source file not found: ${task.src}`);
    success = false;
  }
}

if (success) {
  console.log(`\n🎉 Environment successfully set to [${mode.toUpperCase()}]!`);
  if (mode === "local") {
    console.log("👉 Run 'npm run dev' to start frontend with local backend (http://localhost:5001/api)");
    console.log("👉 Run 'cd backend && npm run dev' to start local backend server.\n");
  } else {
    console.log("👉 Run 'npm run build' to bundle frontend for production.");
    console.log("👉 Deploy backend with prod.env / .env on your production server.\n");
  }
} else {
  console.error("\n❌ Some environment files could not be copied. Please check warnings above.\n");
  process.exit(1);
}
