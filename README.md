# Sadiq Abimbola — Artist Website

Portfolio site for painter Sadiq Abimbola Rukayat ([@sadiq_abimbola_rukayat](https://www.instagram.com/sadiq_abimbola_rukayat/)).
Built with Next.js 16 (App Router), React 19 and Tailwind CSS 4.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Pages

- `/` — home: hero (the name with painting details floating around it), About, Featured works,
  Process, Exhibitions (Undiscovered Abuja 3.0), Contact form, footer
- `/work` — all paintings; `/work/[slug]` — one page per painting
- `/info` — biography, facts, artist statement and exhibition list

## Editing content

- `data/site.js` — name, bio facts, social links, email, press, artist statement.
- `data/works.js` — the paintings (titles, medium, size, year, descriptions, image paths).
- `data/exhibitions.js` — exhibitions and the Process steps.
- Images: `public/works/` (full paintings), `public/details/` (close-up crops used for home tiles
  and painting pages), `public/artist/`, `public/exhibitions/`. Home tiles are listed in
  `components/HomeCanvas.js`.

## Placeholders still to fill

Search the code for `PLACEHOLDER`. Outstanding:

- Real titles, sizes and years for **Untitled I** and **Untitled II** (`workingTitle: true`).
- High-resolution photographs of **Sisters in Strength** and **Ireti** — the current images are
  small crops from the exhibition catalogue (`lowRes: true`), and their detail photos are placeholders.
- The artist's own words for each painting's "About the painting" text.
- An artist portrait (`/info` shows a placeholder box) — add `public/artist/portrait.jpg`.
- Contact email, studio city, other social links, the OBADARABI feature link.
- Other past exhibitions (two placeholder rows) and the confirmed year of Undiscovered Abuja 3.0.
- The two studio videos in Drive aren't used yet.

## Contact form

The form on the home page (`/#contact`) emails enquiries through [Resend](https://resend.com).
Add these environment variables in Vercel (Project → Settings → Environment Variables), then redeploy:

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | API key from resend.com |
| `CONTACT_TO_EMAIL` | the inbox enquiries should go to |
| `CONTACT_FROM_EMAIL` | optional — e.g. `Website <hello@yourdomain.com>` once your domain is verified in Resend |

Until they are set, the form validates input but tells visitors to message on Instagram instead.
