# Favour Oluwapamilerin Akintade

Portfolio for Favour Oluwapamilerin Akintade, a video editor and AI content creator based in Ekiti State, Nigeria. The site is a light editorial gallery of selected work, case studies, services, and a contact form.

## Requirements

- Node.js 20.9 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Pages

The homepage (`/`) is Hero, About, Long-form AI Storytelling, Talking-head & on-camera videos, Selected work, Services, Skills, Process, Testimonials (hidden until quotes are added), Work with me as a creator, and Contact. The header, footer, and floating WhatsApp button sit in the root layout.

| Route | Contents |
| --- | --- |
| `/` | Homepage |
| `/work` | Full project gallery |
| `/work/[slug]` | Case study for one project |

**View selected work** in the hero scrolls to the featured series, with Selected work below it. The header links jump to the matching section on the homepage.

## Selected work

| Project | Route |
| --- | --- |
| Vipera Hall | `/work/vipera-hall` |
| The Girl Who Could Smell Death | `/work/the-girl-who-could-smell-death` |
| The Girl Whose Blood Controls Both Kingdoms | `/work/the-girl-whose-blood-controls-both-kingdoms` |
| 3 Free Certificates for Your CV | `/work/3-free-certificates-for-your-cv` |
| 4 Ways to Learn Coding Without a ₦200k Bootcamp | `/work/4-ways-to-learn-coding` |
| 200+ Fully Funded Scholarships for Nigerian Students | `/work/fully-funded-scholarships` |
| DS Tech — AI Social-Media Advertising Video | `/work/ds-tech-ai-social-media-ad` |
| The Bridge Transport, RCCG — Road-Safety Awareness Film | `/work/the-bridge-road-safety-awareness` |
| Elora Medical Centre — AI UGC Healthcare Video | `/work/elora-medical-centre` |
| Junqo — Product Motion Graphics | `/work/junqo-motion-graphics` |
| Nannoy — Cinematic Product Update Teaser | `/work/nannoy-announcement` |
| Nannoy — Product Explainer Video | `/work/nannoy-product-explainer` |

The gallery filters are All, Long-Form AI, On Camera, Short-Form, AI Videos, Public Awareness, Promotional, Motion Graphics, and Social Media. A project shows under each id listed in its `categories` array.

The homepage hero shows the portrait from `site.profile`, with the names in `site.clients` listed underneath.

Cards play a six-second excerpt of the project muted and looping while the frame is on screen. Cloudinary cuts the excerpt from `videoUrl` (`reelClipSrc` in `src/lib/embed.js`), so no extra files are needed. A still poster stays up until playback starts. Visitors who prefer reduced motion, and projects with no video, stay on the still. **Watch project** opens the player with sound. YouTube and Vimeo links work in that player as well as local `.mp4`, `.webm`, and `.ogg` files.

## Edit the site

Copy lives in data files and a few components. Paths below are from the project root.

| What to change | Where |
| --- | --- |
| Name, role, location, tagline, portrait, navigation | `src/data/site.js` |
| About copy | `src/components/About.jsx` |
| Email, phone, WhatsApp, and social links (used in Let’s talk, the footer, the WhatsApp button, and the form fallback) | `src/data/site.js` |
| Projects and case studies | `src/data/projects.js` |
| Service cards | `src/data/services.js` |
| Tools and craft lists | `src/data/skills.js` |
| Process steps | `src/data/process.js` |
| Client quotes | `src/data/testimonials.js` |
| Creator platforms, follower counts, niches, formats | `src/data/creator.js` |
| CV | PDF in `public/cv/`, path in `cvUrl` in `src/data/site.js` |

The portrait is `public/images/projects/my portrait.png`, referenced from `site.profile` in `src/data/site.js`.

### Add a project

Add an object to the `projects` array in `src/data/projects.js`. The case-study URL is `/work/` plus `slug`.

| Field | Purpose |
| --- | --- |
| `slug` | URL segment. Use lowercase words and hyphens. |
| `title`, `summary` | Card and case-study copy. |
| `categories` | Filter ids, also printed as the tags on the card: `long-form` and `on-camera` (each has its own homepage section), `short-form`, `ai`, `public-awareness`, `promotional`, `motion`, `social`. |
| `frame` | `square` (1:1), `vertical` (9:16), or `wide`. |
| `thumbnail`, `thumbnailAlt` | Poster image and its description. |
| `tools` | Short tool list on the card. An empty array hides that line. |
| `caseStudy` | `brief`, `challenge`, `approach`, `result`. Empty ones are hidden. |
| `previewStart` | Optional. Second at which the card's six-second preview starts (default 1). |
| `facts` | Label and value rows on the case study. A fact may include `href`. |
| `videoUrl` | A Cloudinary (or other hosted) `.mp4` link, YouTube, or Vimeo. |
| `isPlaceholder` | `false` for finished work. |

When `facts` is omitted, the case study lists the tools instead.

Put posters in `public/images/projects/`. Host video files on Cloudinary and paste the link into `videoUrl`. Large videos kept in the repository slow down cloning and deploys.

## Contact form

The form posts to `/api/contact`. Copy `.env.example` to `.env.local`. That file is gitignored. Choose one provider and leave the other blank. Never prefix secret keys with `NEXT_PUBLIC_`.

**Resend.** Create an API key and a verified from-address, then set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL`.

**Formspree.** Create a form and set `FORMSPREE_FORM_ID` to the id in `https://formspree.io/f/<id>`.

With neither provider set, the form still checks the fields and opens the visitor’s email app, addressed to `email` in `src/data/site.js`.

The live address defaults to `LIVE_URL` in `src/data/site.js`. Set `NEXT_PUBLIC_SITE_URL` when you move to a custom domain; localhost values are ignored. The sitemap, `robots.txt`, canonical URL, and Open Graph tags use it.

## Deploy

The production build is `npm run build`. On [Vercel](https://vercel.com/new), import the repository, add the variables from `.env.example`, and deploy. No extra Next.js config is required.

## Project layout

```
src/app/                routes, layout, sitemap, robots, contact API
src/app/work/[slug]/    case-study page
src/components/         page sections and the project gallery
src/data/               editable site content
src/lib/                video embeds, form validation, WhatsApp link
public/images/projects/ poster images and the portrait
```

## Accessibility and SEO

The site includes a skip link, labelled landmarks and form fields, a keyboard-operable mobile menu, and a project dialog that closes with Escape. Motion follows `prefers-reduced-motion`. Metadata, an Open Graph image, a favicon, `sitemap.xml`, and `robots.txt` are generated by the App Router.
