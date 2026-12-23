import { createFileRoute } from "@tanstack/react-router";
import { r2Asset } from "@/lib/assets";
import { Reveal, SectionHeading } from "@/components/site/reveal";

const craftImage = r2Asset("website-assets/1787214307298-craft.jpg");

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Dhanalaxmi Jewellers" },
      {
        name: "description",
        content:
          "Three generations of South Indian silver makers making BIS 925 hallmarked silver jewellery since 1978.",
      },
      { property: "og:title", content: "About Us — Dhanalaxmi Jewellers" },
      {
        property: "og:description",
        content: "The story, hand-work and purity promise behind Dhanalaxmi Jewellers silver.",
      },
    ],
  }),
  component: AboutPage,
});

const pillars = [
  ["Mission", "Make pure 925 hallmarked silver easy to buy and trust for every Indian family."],
  ["Vision", "Pure silver in every Indian home, made with care and sold at an honest price."],
  ["Promise", "Clear weight details, BIS hallmarked purity, and free lifetime polish and repair."],
];

function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-[88rem] px-6 py-24 lg:px-10">
        <SectionHeading
          eyebrow="Since 1978"
          title="A family of silver makers"
          description="What started as a small shop workbench is now a team of 42 skilled silver makers — still following the same rule our grandfather set: never compromise on purity, and never rush the finishing."
          align="left"
        />
        <Reveal delay={0.1} className="mt-16 overflow-hidden rounded-[1.25rem]">
          <img
            src={craftImage}
            alt="Silver maker carefully setting a stone into silver jewellery"
            loading="lazy"
            width={1400}
            height={1000}
            className="w-full object-cover"
          />
        </Reveal>
      </section>

      <section className="border-y border-border bg-secondary py-24">
        <div className="mx-auto grid max-w-[88rem] gap-8 px-6 lg:grid-cols-3 lg:px-10">
          {pillars.map(([title, copy], i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="luxe-card luxe-card-hover h-full bg-background p-9">
                <p className="text-eyebrow">{title}</p>
                <p className="mt-5 text-xl leading-relaxed">{copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[88rem] px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="How It Is Made" title="From design to gift box" />
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Design", "Our own designs inspired by traditional temple art."],
            ["Casting", "Made from fresh 925 silver, no scrap metal mixed."],
            ["Finishing", "Careful hand filing, cleaning and anti-tarnish polish."],
            ["Purity Check", "BIS hallmark stamp, weight card and lifetime care support."],
          ].map(([t, c], i) => (
            <Reveal key={t} delay={i * 0.08} className="border-t border-border pt-6">
              <p className="font-price text-xl text-maroon">0{i + 1}</p>
              <p className="mt-3 text-lg">{t}</p>
              <p className="mt-2 text-sm text-muted-foreground">{c}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}