# Node.js Starter

TypeScript Express starter with Drizzle ORM, PostgreSQL, Zod, OpenAPI docs, and Docker.

## Clone

```bash
git clone https://github.com/ManishJoc14/nodejs-starter.git
cd nodejs-starter
```

## Setup

```bash
cp .env.example .env
```

## Run with Docker

```bash
docker compose up --build
```

API: http://localhost:4000
Docs: http://localhost:4000/api/docs

## Run locally (without Docker)

```bash
npm install
npm run dev
```

Requires PostgreSQL running and `DATABASE_URL` set in `.env`.

## Scripts

- `npm run dev` – start dev server
- `npm run build` – compile TypeScript
- `npm test` – run tests
- `npm run lint` – lint code
- `npm run db:studio` – open Drizzle Studio

## License

ISC
