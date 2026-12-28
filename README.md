# Portfolio
Run: `npm install`, then `npm run dev` (http://localhost:3000). Deploy by importing the repo into Vercel.

- Content, links, photo, resume, screenshots: `data/site.ts` (files go in `public/`).
- Contact form: create a form at formspree.io, set `NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/yourid` in `.env.local` and in Vercel, then redeploy. Send a test message.
- The certificate PDFs in `public/certificates` become public once deployed.
