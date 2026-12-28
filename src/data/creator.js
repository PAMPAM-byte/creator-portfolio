import { site } from "@/data/site";

/**
 * WORK WITH ME AS A CREATOR
 * Fill in `followers` and `views` with real numbers, e.g. "12.4K" and "3K–8K".
 * An empty value is hidden on the site.
 */
export const creator = {
  platforms: [
    { name: "X", href: site.social.twitter, followers: "", views: "" },
    { name: "TikTok", href: site.social.tiktok, followers: "", views: "" },
    { name: "Instagram", href: site.social.instagram, followers: "", views: "" },
  ],
  handle: "@pamilhereen",
  niches: ["Tech", "AI tools", "Gadgets", "Apps"],
  formats: ["UGC video", "Product review", "Explainer", "AI ad"],
};
