# Deploying Dhanalaxmi Jewellers to Hostinger

Fullstack e-commerce storefront (`dist/`) + Node.js/Express MySQL API (`backend/dist/server.js`) with 100% Cloudflare R2 media assets and MySQL database.

Target Production Domain: **https://dhanalaxmi.trishaki.com**

---

## Architecture Overview

1. **Frontend**: React + Vite + TanStack Router built to `dist/`.
2. **Backend**: Express + Prisma (MySQL) built to `backend/dist/server.js`.
3. **Unified Node.js Serving**: In production, `backend/dist/app.ts` automatically serves `/api/*` endpoints **and** the built `dist/` SPA + routes when `dist/index.html` is present—avoiding Apache `mod_proxy` issues on shared/cloud hosting.
4. **Assets**: Zero local images in git or `dist/`; all media loads directly from Cloudflare R2 (`dhanalaxmi-jewellers`).

---

## Step 1: Push Code to GitHub

Your `.env`, `local.env`, `prod.env`, `backend/.env`, `backend/local.env`, and `backend/prod.env` are gitignored so credentials are never exposed in git.

- **Fullstack / Frontend Repo (`frontend` remote)**: `dhanalaxmi-frontend.git` (`main` branch)
- **Standalone Backend Repo (`backend/` -> `origin` remote)**: `dhanalaxmi-backend.git` (`main` branch)

```bash
# Push backend repository
cd backend && git push origin main && cd ..

# Push frontend / fullstack repository
git push frontend main
```

---

## Step 2: Hostinger hPanel -> Node.js Web App Setup

1. Open **Hostinger hPanel** -> **Advanced** -> **Node.js** (or **Websites -> Node.js Web App**).
2. Connect/Select your GitHub repository (`dhanalaxmi-silver-luxe`, branch `main`) on **`dhanalaxmi.trishaki.com`**.
3. Set:
   - **Node.js Version**: `20` or `22` LTS
   - **Application Mode**: `Production`
   - **Application Startup File**: `backend/dist/server.js`
4. Add Environment Variables in hPanel (or upload `backend/prod.env` & root `prod.env` via File Manager / SSH):
   - **Backend (`backend/.env` or `backend/prod.env`)**:
     - `NODE_ENV=production`
     - `PORT=5001` (Hostinger overrides `PORT` automatically when Passenger runs)
     - `DATABASE_URL="mysql://..."`
     - `JWT_SECRET="..."`
     - `CORS_ORIGIN="https://dhanalaxmi.trishaki.com"`
     - `R2_ACCOUNT_ID="b20d31ac3c8b54ab9bb736fe8204867f"`
     - `R2_ACCESS_KEY_ID="<token-for-dhanalaxmi-jewellers-bucket>"`
     - `R2_SECRET_ACCESS_KEY="<secret-for-dhanalaxmi-jewellers-bucket>"`
     - `R2_BUCKET_NAME="dhanalaxmi-jewellers"`
     - `R2_PUBLIC_DOMAIN="https://pub-51a7bb4d9a174e2383db26f666d1e2a5.r2.dev"`
     - `MSG91_AUTH_KEY`, `MSG91_TEMPLATE_ID`
     - `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`
   - **Frontend (`prod.env` before `npm run build:prod`)**:
     - `VITE_API_URL="https://dhanalaxmi.trishaki.com/api"`
     - `VITE_RAZORPAY_KEY_ID="..."`
     - `VITE_R2_PUBLIC_URL="https://pub-51a7bb4d9a174e2383db26f666d1e2a5.r2.dev"`

---

## Step 3: Install, Push Prisma Schema & Build (via Hostinger Terminal / SSH)

From the project root on Hostinger:

```bash
# Install frontend + backend dependencies and build both in prod mode
npm install
npm run build:fullstack

# Push Prisma schema to MySQL
cd backend
npx prisma db push
```

If setting up a fresh empty MySQL database for the first time, seed products and create the admin user:

```bash
npm run seed
npm run seed:admin
```

---

## Step 4: Start & Verify

1. In **hPanel -> Node.js**, click **Restart**.
2. Verify API health & database connectivity:
   - `https://dhanalaxmi.trishaki.com/api/health` -> should return `{"status":"OK",...}`
   - `https://dhanalaxmi.trishaki.com/api/products` -> should return MySQL products
   - `https://dhanalaxmi.trishaki.com/api/settings/store` -> should return store settings
3. Open `https://dhanalaxmi.trishaki.com` and `https://dhanalaxmi.trishaki.com/admin`.

---

## Alternative: Serving Frontend via `public_html/` + Separate Node.js Backend

If Hostinger serves `public_html/` via Apache/LiteSpeed separately from your Node.js app:

1. Upload the contents of `dist/` (including `dist/.htaccess`) into `public_html/`.
2. Run only `backend/dist/server.js` in Hostinger Node.js App and proxy `/api/*` via `.htaccess`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On

  # Proxy API requests to Node.js backend
  RewriteCond %{REQUEST_URI} ^/api/ [NC]
  RewriteRule ^(.*)$ http://127.0.0.1:5001/$1 [P,L]

  # SPA routing for built static files in public_html/
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```
