# Deploying Dhanalaxmi Jewellers on Hostinger

All three services run on **Hostinger** (no Railway), backed **100% by MySQL** and **Cloudflare R2 (`dhanalaxmi-jewellers`)**:

| Service | Production URL | Source / Entrypoint |
| :--- | :--- | :--- |
| **Storefront Website** | `https://dhanalaxmijewellerss.com` | Built `dist/` static files |
| **Admin Console** | `https://admin.dhanalaxmijewellerss.com` | Same built `dist/` (auto-routes `admin.*` to `/admin`) |
| **Backend API** | `https://api.dhanalaxmijewellerss.com/api` | Hostinger Node.js App (`backend/dist/server.js`) |
| **Media Storage / CDN** | `https://pub-51a7bb4d9a174e2383db26f666d1e2a5.r2.dev` | Cloudflare R2 `dhanalaxmi-jewellers` |

---

## 1. Hostinger Setup for All 3 Domains

### A. Storefront (`dhanalaxmijewellerss.com`)
- **Automated CI/CD**: Pushing to `main` on `dhanalaxmi-frontend.git` triggers `.github/workflows/deploy.yml`, which builds `./dist/` using `.env.production` (`VITE_API_URL="https://api.dhanalaxmijewellerss.com/api"`) and mirrors `./dist/` to Hostinger via `lftp`.
- Make sure **Hostinger -> Advanced -> GIT** is NOT pointing a raw git webhook at `public_html/` (otherwise Hostinger overwrites built `dist/` files with unbuilt source `index.html`).

### B. Admin Console (`admin.dhanalaxmijewellerss.com`)
- In **Hostinger -> Domains -> Subdomains**, create `admin.dhanalaxmijewellerss.com`.
- Point its document root either:
  1. **Recommended**: To the exact same `public_html/` folder as `dhanalaxmijewellerss.com` (the app automatically detects `admin.*` hostname in `src/routes/__root.tsx` and routes directly to `/admin` / `/admin/login`), **or**
  2. Copy/upload the same `dist/` folder contents (including `dist/.htaccess`) into `admin.dhanalaxmijewellerss.com`'s folder.

### C. Backend API (`api.dhanalaxmijewellerss.com`)
- In **Hostinger -> Domains -> Subdomains**, create `api.dhanalaxmijewellerss.com`.
- In **Hostinger -> Websites / Advanced -> Node.js Web App**:
  - **Domain / Subdomain**: `api.dhanalaxmijewellerss.com`
  - **Node.js Version**: `20` or `22` LTS
  - **Application Mode**: `Production`
  - **Application Startup File**: `dist/server.js` (if deploying `dhanalaxmi-backend.git` directly) or `backend/dist/server.js` (if deploying monorepo)
- Add `backend/.env` (or Hostinger Node.js Environment Variables) with:
  - `NODE_ENV=production`
  - `DATABASE_URL="mysql://..."`
  - `JWT_SECRET="..."`
  - `CORS_ORIGIN="https://dhanalaxmijewellerss.com,https://www.dhanalaxmijewellerss.com,https://admin.dhanalaxmijewellerss.com"`
  - `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` (token with Read+Write access to `dhanalaxmi-jewellers`)
  - `R2_BUCKET_NAME="dhanalaxmi-jewellers"`
  - `R2_PUBLIC_DOMAIN="https://pub-51a7bb4d9a174e2383db26f666d1e2a5.r2.dev"`
  - `MSG91_AUTH_KEY`, `MSG91_TEMPLATE_ID`
  - `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`
- Run database schema push & build in Hostinger Terminal/SSH inside `backend/`:
  ```bash
  npm install
  npx prisma db push
  npm run build
  ```
- Seed initial data once on a fresh database:
  ```bash
  npm run seed
  npm run seed:admin
  ```

---

## 2. Build & Push Commands

```bash
# 1. Switch local env & build both packages
npm run env:prod
npm run build:fullstack

# 2. Push backend repo (dhanalaxmi-backend.git)
cd backend && git push origin main && cd ..

# 3. Push frontend repo (dhanalaxmi-frontend.git -> auto-deploys ./dist/ via GitHub Actions)
git push frontend main
```

---

## 3. Live Verification Checklist
- API Health: `https://api.dhanalaxmijewellerss.com/api/health` -> `{"status":"OK",...}`
- API Store Settings: `https://api.dhanalaxmijewellerss.com/api/settings/store` -> JSON store settings from MySQL
- Storefront: `https://dhanalaxmijewellerss.com` loads cleanly with R2 images and calls `https://api.dhanalaxmijewellerss.com/api/...`
- Admin Panel: `https://admin.dhanalaxmijewellerss.com` opens `/admin/login` and signs in against MySQL
