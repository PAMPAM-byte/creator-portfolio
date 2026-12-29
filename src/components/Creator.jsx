import SectionHeader from "@/components/SectionHeader";
import { creator } from "@/data/creator";
import { site } from "@/data/site";

const rateCardHref = `mailto:${site.email}?subject=${encodeURIComponent(
  "Rate card request",
)}&body=${encodeURIComponent(
  "Hi Favour, please send me your rate card.\n\nBrand:\nProduct:\nPlatform:\nTimeline:",
)}`;

const lists = [
  { title: "Niches", items: creator.niches },
  { title: "Formats", items: creator.formats },
];

export default function Creator() {
  return (
    <section
      id="creator"
      aria-labelledby="creator-heading"
      className="scroll-mt-20 bg-wash px-5 py-16 sm:px-10 md:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-[1240px]">
        <SectionHeader
          id="creator-heading"
          kicker="For brands"
          meta={creator.handle}
          title="Work with me as a creator"
        >
          I also make content on my own channels, on camera or with AI, for
          tech, AI, gadget, and app brands.
        </SectionHeader>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <ul className="border-t border-ink/15 lg:col-span-6">
            {creator.platforms.map((platform) => {
              const stats = [
                platform.followers && `${platform.followers} followers`,
                platform.views && `${platform.views} typical views`,
              ].filter(Boolean);
              return (
                <li key={platform.name} className="border-b border-ink/15">
                  <a
                    href={platform.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5 transition-opacity duration-300 hover:opacity-60"
                  >
                    <span className="display text-3xl text-ink">
                      {platform.name}
                    </span>
                    <span className="text-[15px] text-mute">
                      {stats.length ? stats.join(" · ") : creator.handle} ↗
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="space-y-10 lg:col-span-5 lg:col-start-8">
            {lists.map((list) => (
              <div key={list.title}>
                <h3 className="eyebrow text-mute">{list.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {list.items.map((item) => (
                    <li
                      key={item}
                      className="border border-ink/20 px-3.5 py-2 text-[15px] text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex flex-wrap gap-3">
              <a href={rateCardHref} className="btn-primary">
                Request rate card
              </a>
              <a href="#on-camera" className="btn-outline">
                Watch me on camera
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
