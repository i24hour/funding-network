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
- **Apply** — a short application. Review it, then send it from your own email to the partnership.

Applications are composed in the browser and handed to the founder’s mail app. Nothing is stored on a server. The address is `sitanshu@thefundingnetwork.in`. The phone number opens a WhatsApp chat. Both live in `src/lib/site.ts`.

## Stack

Next.js, TypeScript, Tailwind CSS, and shadcn/ui.
