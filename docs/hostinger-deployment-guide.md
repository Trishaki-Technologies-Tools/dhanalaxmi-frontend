# Deploying Dhanalaxmi Jewellers to Hostinger

Fullstack e-commerce storefront (`dist/`) + Node.js/Express MySQL API (`backend/dist/server.js`) with 100% Cloudflare R2 media assets (`dhanalaxmi-jewellers`) and MySQL database.

- **Live Frontend Domain (Hostinger)**: `https://dhanalaxmi.trishaki.com`
- **Live Backend API (Railway)**: `https://dhanalaxmi-backend-production.up.railway.app/api`
- **Cloudflare R2 CDN**: `https://pub-51a7bb4d9a174e2383db26f666d1e2a5.r2.dev`

---

## Automated Deployment Flow

### 1. Frontend (`dhanalaxmi-frontend.git` -> Hostinger via GitHub Actions)
Pushing to `main` on `dhanalaxmi-frontend.git` triggers `.github/workflows/deploy.yml`:
1. Runs `npm install` and `npm run build` (`vite build --mode prod`, loading `.env.production`).
2. Mirrors `./dist/` (including `dist/.htaccess` with Apache/LiteSpeed JS/CSS MIME headers and SPA fallback) to Hostinger via `lftp` using GitHub repository secrets (`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`).

### 2. Backend (`dhanalaxmi-backend.git` -> Railway / Node.js)
Pushing to `main` on `dhanalaxmi-backend.git` deploys `backend/` (`npm run build` -> `node dist/server.js`) connected to MySQL and Cloudflare R2.
Required production environment variables on backend:
- `NODE_ENV=production`
- `DATABASE_URL` (MySQL connection string)
- `JWT_SECRET`
- `CORS_ORIGIN="https://dhanalaxmi.trishaki.com"`
- `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME="dhanalaxmi-jewellers"`, `R2_PUBLIC_DOMAIN="https://pub-51a7bb4d9a174e2383db26f666d1e2a5.r2.dev"`
- `MSG91_AUTH_KEY`, `MSG91_TEMPLATE_ID`
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`

---

## Manual Build & Push Commands

```bash
# 1. Switch local env & build both packages
npm run env:prod
npm run build:fullstack

# 2. Push backend repo
cd backend && git push origin main && cd ..

# 3. Push frontend repo (triggers GitHub Actions -> Hostinger lftp deploy)
git push frontend main
```

---

## Optional: Unified Hostinger Node.js App Mode

If hosting the backend on Hostinger Node.js Web App instead of Railway, set:
- **Application Startup File**: `backend/dist/server.js`
- `backend/src/app.ts` automatically serves `/api/*` and falls back to `dist/` when `dist/index.html` is present.
