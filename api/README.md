# Nabda API (Neon + Prisma)

## Setup

1. Create a Neon project and copy the connection string.
2. Copy env file and fill values:

```bash
cp .env.example .env
```

3. Install and push schema:

```bash
npm install
npx prisma generate
npx prisma db push
```

4. Run locally:

```bash
npm run dev
```

API base URL: `http://localhost:3001`
