import SectionHeader from "@/components/SectionHeader";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  if (testimonials.length === 0) return null;
  const single = testimonials.length === 1;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-20 px-5 pb-16 sm:px-10 md:pb-24 lg:px-16"
    >
      <div className="mx-auto max-w-[1240px]">
        <SectionHeader
          id="testimonials-heading"
          kicker="Testimonials"
          title="What clients say"
        />
        <ul
          className={single ? "" : "grid gap-10 md:grid-cols-2 lg:grid-cols-3"}
        >
          {testimonials.map((item) => (
            <li key={item.name}>
              <figure className="border-t border-line pt-6">
                <blockquote
                  className={`text-ink ${
                    single
                      ? "max-w-4xl text-3xl leading-tight font-medium tracking-tight md:text-5xl"
                      : "text-xl leading-8"
                  }`}
                >
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 text-[15px] text-mute">
                  <span className="block font-medium text-ink">
                    {item.name}
                  </span>
                  {item.role}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
