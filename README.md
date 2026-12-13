# Dhanalaxmi Jewellers Website

Fullstack e-commerce storefront and admin portal for **Dhanalaxmi Silver Luxe**.

## Project Structure

```
.
├── src/                  # React 19 + Vite + TanStack Router frontend
├── public/               # Static assets (favicon, robots.txt, .htaccess)
├── backend/              # Express + TypeScript + Prisma (MySQL) API
│   ├── prisma/           # Prisma schema, seeders, and seed data
│   ├── scripts/          # Maintenance & R2/DB utility scripts
│   └── src/              # Express routes, controllers, middlewares, config
├── scripts/              # Workspace scripts (environment switcher)
├── docs/                 # Deployment documentation
├── local.env             # Frontend local environment config (gitignored)
└── prod.env              # Frontend production environment config (gitignored)
```

## Environment Modes

Switch both frontend and backend between local testing and production:

```bash
# Localhost testing (uses local.env)
npm run env:local

# Production deployment (uses prod.env)
npm run env:prod
```

## Development & Build

```bash
# Frontend
npm run dev:local
npm run build:prod

# Backend
cd backend
npm run dev
npm run build
```

See [docs/hostinger-deployment-guide.md](docs/hostinger-deployment-guide.md) for deployment instructions.
