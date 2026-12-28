import SectionHeader from "@/components/SectionHeader";
import SeriesShowcase from "@/components/SeriesShowcase";

export default function LongFormSeries() {
  return (
    <section
      id="work"
      aria-labelledby="series-heading"
      className="on-dark scroll-mt-16 bg-panel px-5 py-16 text-snow sm:px-10 md:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-[1240px]">
        <SectionHeader
          id="series-heading"
          kicker="Featured"
          meta="AI drama & story films"
          title="Long-form AI Storytelling"
          tone="dark"
        >
          Complete stories made with AI, from the first character reference to
          the final mix. Watch the trailers.
        </SectionHeader>
        <SeriesShowcase />
      </div>
    </section>
  );
}
