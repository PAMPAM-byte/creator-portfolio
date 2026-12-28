/**
 * SITE SETTINGS — edit this file first.
 * Name, contact details, and social links used across the site.
 * Do not put API keys here. Keys belong in `.env.local` (see `.env.example`).
 */

const LIVE_URL = "https://pampamcreatorportfolio.vercel.app";

// NEXT_PUBLIC_SITE_URL wins when you move to a custom domain. A leftover
// localhost value is ignored so it can never reach the live site's links.
const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
const siteUrl =
  envUrl && !envUrl.includes("localhost")
    ? envUrl.replace(/\/+$/, "")
    : LIVE_URL;

export const site = {
  name: "Favour Oluwapamilerin Akintade",
  shortName: "Favour",
  displayName: "Favour Akintade",
  role: "Video Editor & AI Content Creator",
  location: "Ekiti State, Nigeria",
  availability: [
    "Available for remote work worldwide (GMT+1)",
    "Open to full-time, contract & freelance",
  ],
  /** One-line proof under the hero. Leave empty to hide it. */
  proof:
    "Recently delivered a 25-minute, 25-episode AI drama series for a client.",
  /**
   * Put the PDF in /public/cv/ and write its path here, e.g.
   * "/cv/Favour_Akintade_CV.pdf". The Download CV buttons are hidden while empty.
   */
  cvUrl: "/cv/Favour_Akintade_CV.pdf",
  tagline:
    "I create engaging short-form videos, AI-powered visuals, promotional content, and story-driven edits that help brands communicate and connect with their audience.",
  description:
    "Portfolio of Favour Oluwapamilerin Akintade — a video editor and AI content creator in Ekiti State, Nigeria, working in short-form, promotional, motion-graphics, and AI-generated video.",
  url: siteUrl,
  locale: "en_NG",

  /**
   * Hero portrait. File: public/images/projects/my portrait.png
   */
  profile: {
    src: "/images/projects/my portrait.png",
    alt: "Favour Oluwapamilerin Akintade — Video Editor & AI Content Creator.",
  },

  /** Organisations named in the "Made for" row under the hero. */
  clients: [
    "DS Tech and Digital Marketing Agency",
    "The Bridge Transport, RCCG",
    "Junqo",
    "Nannoy",
  ],

  /**
   * CONTACT — used in Let’s talk, the footer, the WhatsApp button,
   * and the contact-form fallback. Change it here only.
   * WhatsApp uses the digits-only number (country code, no + or spaces).
   */
  email: "favourpamilerin1@gmail.com",
  phoneDisplay: "+234 705 083 0039",
  phoneHref: "tel:+2347050830039",
  whatsappNumber: "2347050830039",
  whatsappMessage:
    "Hi Favour, I would like to talk about a video project.",

  social: {
    linkedin: "https://www.linkedin.com/in/favour-akintade-394a55342",
    twitter: "https://x.com/pamilhereen",
    instagram: "https://www.instagram.com/pamilhereen",
    tiktok: "https://www.tiktok.com/@pamilhereen",
  },

  form: {
    projectTypes: [
      "Short-form video",
      "AI video",
      "Long-form AI storytelling",
      "AI voiceover & sound",
      "Creator partnership / UGC",
      "Promotional / brand",
      "Motion graphics",
      "Social media content",
      "Content repurposing",
      "Something else",
    ],
    budgets: [
      "Under ₦100k / $100",
      "₦100k–300k / $100–300",
      "₦300k–700k / $300–700",
      "₦700k+ / $700+",
      "Let’s discuss",
    ],
  },
};

export const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#contact", label: "Contact" },
];
