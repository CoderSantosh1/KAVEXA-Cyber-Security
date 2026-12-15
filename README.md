# Kavexa

32-page cyber security website (Next.js App Router + Tailwind CSS 4), built from the Figma frame "Home V2".

```bash
npm install
npm run dev
```

## Where things live
- `app/` one folder per page; each page only picks sections and passes them data
- `components/common/` header and footer
- `components/sections/<Name>/` page sections, grouped by page
- `components/ui/` small shared pieces (buttons, cards, icons)
- `data/data.json` all text, links and image paths
- `data/index.ts` loads the JSON and checks it against `type/section.ts`
- `public/images/<page>/` images grouped by page (`common/` for shared ones)
- Theme colours and type scale: `app/globals.css`

## Before launch
- Replace `hello@kavexa.example` in `data/data.json` (it appears in the contact details and privacy text too). Forms open the visitor's email app; there is no backend.
- Inner-page copy, case studies, articles, job roles and reviews are sample content. Replace them with real ones.
- Service status on `/help` is a static sample.
- Have the privacy policy and terms reviewed.
- Social links in the footer point to the platforms' home pages.
- Certification badges are placeholders and the pricing plans show "Custom quote". Add real certificates and prices.

## Sample content to replace before going live

Team names, awards and partners in `data/data.json` are made-up samples. The photos in
`public/images/team/` are Unsplash stock portraits used as placeholders, not real staff; replace them with your own. Contact map: `pages.contact.map`.
