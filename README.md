# Safe Vanguard - Website

Production-ready marketing website for **Safe Vanguard**, a Lisbon-based cybersecurity consultancy and part of the Grupo Investe ecosystem.

**Stack:** React 18 · Vite · TypeScript · Tailwind CSS · Framer Motion · React Router · react-i18next · react-helmet-async

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → /dist
npm run preview    # preview production build locally
```

---

## Editing content

All copy lives in two TypeScript files - no need to touch components:

| File | Language |
|------|----------|
| `src/content/pt.ts` | Portuguese (default) |
| `src/content/en.ts` | English |

Both files export a typed object with keys for every page section. Search for the text you want to change and update it in both files.

**Marked placeholders** - items that must be confirmed with the client before launch are annotated with `// TODO: confirm with client` in source files.

---

## Adding / editing services

1. Open `src/content/en.ts` and `src/content/pt.ts`.
2. Find the `services.items` array.
3. Add or update a service object:

```ts
{
  id: 'my-new-service',
  title: 'New Service Name',
  subtitle: 'Optional badge',
  description: 'One-paragraph description.',
  icon: 'Shield',   // any icon name from lucide-react
}
```

4. Add highlights and deliverables to the `SERVICE_DETAILS` map in `src/pages/ServicesPage.tsx`.

---

## Changing the brand colours

Edit the custom colours in `tailwind.config.js`:

```js
colors: {
  brand: {
    red: '#C8102E',        // primary accent
    'red-dark': '#A50D25', // hover state
    'red-light': '#E11D2A',
  },
  dark: '#0B0B0F',         // body text / dark sections
  'gray-subtle': '#F8F9FA', // light section backgrounds
}
```

---

## Swapping the logo

Replace `src/assets/logo-hor.png` with the new logo file (keep the same filename, or update the import paths in `Header.tsx` and `Footer.tsx`).

---

## Setting up the contact form

The form submits to the URL in `VITE_FORM_ENDPOINT`. Set it in a `.env` file:

```
VITE_FORM_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
```

Without this variable the form simulates a successful submission (for development).

---

## Adding blog posts

Open `src/content/en.ts` (and `pt.ts`) and add an object to the `resources.posts` array:

```ts
{
  slug: 'my-post-slug',
  title: 'Post title',
  date: '2026-06-01',
  category: 'Compliance',
  excerpt: 'One-paragraph teaser.',
}
```

Full article pages are not yet implemented - clicking a post currently stays on the Resources page. Add a `/resources/:slug` route and a `ArticlePage.tsx` component when ready.

---

## Deployment

### Vercel

```bash
npx vercel
```

Set `VITE_FORM_ENDPOINT` in Vercel → Project Settings → Environment Variables.

### Netlify

```bash
npm run build
# drag-and-drop /dist folder into Netlify
```

Or connect the repo; set build command `npm run build` and publish directory `dist`.

Add a `_redirects` file in `/public`:

```
/* /index.html 200
```

---

## File structure

```
src/
├── assets/           logo, flags, images
├── components/
│   ├── layout/       Header · Footer
│   ├── sections/     Hero · TrustBar · ServicesOverview · WhyUs · Stats · HowWeWork · CtaBand
│   └── ui/           Button · SectionHeader · FadeIn
├── content/          en.ts · pt.ts  ← edit copy here
├── i18n.ts           i18next configuration
├── pages/            HomePage · ServicesPage · AboutPage · IndustriesPage · ResourcesPage · ContactPage · NotFound
├── App.tsx           routing
└── main.tsx          entry point
```

---

## Client confirmation checklist

Before launch, confirm the following with the client:

- [ ] Real service catalog (currently using best-practice placeholders)
- [ ] Certifications held (ISO 27001, OSCP, CISSP, etc.)
- [ ] Technology / vendor partnerships (Microsoft, Fortinet, Palo Alto, etc.)
- [ ] Team bios and leadership names
- [ ] Any nameable client references or anonymised case studies
- [ ] Exact brand hex values and updated logo file
- [ ] Privacy Policy, Cookie Policy, Terms of Use documents
- [ ] Form submission endpoint
