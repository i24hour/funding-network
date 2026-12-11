# Funding Network

A founder community site for Funding Network (`fundingnetwork.in`), in partnership with Nexus Venture Partners.

The site is the front door: who we fund, how an introduction works, and a short application a founder can send.

## Run it

```bash
npm install
npm run dev
```

The dev server listens on [http://127.0.0.1:3847](http://127.0.0.1:3847).

## Pages

- **Home** — the practice, the path from a letter to capital, where we pay attention, and the Nexus Venture Partners partnership.
- **Thesis** — a letter on who we fund.
- **Apply** — a short application. Review it and submit it directly to Funding Network.

## Applications

Set server-only `DATABASE_URL` in Vercel using the Neon integration. For local testing, use an isolated database in .env.local. The first submission requires permission to create public.funding_network_applications. The POST handler validates the answers, stores one JSONB record per submission ID and verifies it in the same transaction. Repeating the same request returns the same receipt. There is no public read endpoint or automatic email notification.

Review submissions in the Neon SQL Editor with the appropriate database selected.

```sql
SELECT submitted_at, id, application
FROM public.funding_network_applications
ORDER BY submitted_at DESC;
```

Drafts are kept in session storage when available until confirmed or the tab is closed. If the database is unavailable the visitor can retry or manually email their application. Email fallback submissions are outside the database.

## Stack

Next.js, TypeScript, Tailwind CSS, and shadcn/ui.
