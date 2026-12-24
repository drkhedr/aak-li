# AAK.li: URL shortener

A small URL shortener built with the Next.js App Router, Server Actions and Prisma on MySQL.
Paste a long link, get a five-character short link, and every visit to it is counted.

## Features

- Create short links with a Server Action (no separate API needed)
- Random five-character ids, checked against the database so they never collide
- Redirects through a dynamic route (`/[id]`) that counts visits and returns 404 for unknown ids
- Per-link SEO, Open Graph and Twitter card metadata
- Responsive UI with Tailwind CSS

## Tech stack

Next.js 13 (App Router) · React 18 · Prisma 5 · MySQL · Tailwind CSS

## How it works

| Part | File |
| --- | --- |
| Form that submits the long URL | `app/page.jsx` |
| Server Action that validates the URL, picks a free id and saves it | `actions/serverActions.js` |
| Redirect page that counts the visit and sends the user on | `app/[id]/page.jsx` |
| Database model (`URL`: id, long URL, visits, enabled, created at) | `prisma/schema.prisma` |
| Shared Prisma client (one instance in development) | `prisma/client.ts` |

## Run it locally

You need Node.js 18+ and a MySQL database.

```bash
npm install
cp .env.example .env          # then set DATABASE_URL
npx prisma migrate deploy     # create the table
npm run dev
```

Open http://localhost:3000.

## Ideas for next steps

- Let signed-in users see their links and visit counts
- Custom aliases and link expiry
- Rate limiting on link creation
