import { site } from "@/data/site";

/** Title, description, canonical URL, and link-preview tags for one page. */
export function pageMetadata({ title, description, path, image }) {
  const images = [image || "/opengraph-image"];
  const previewTitle = `${title} — ${site.displayName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: path,
      title: previewTitle,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title: previewTitle, description, images },
  };
}
