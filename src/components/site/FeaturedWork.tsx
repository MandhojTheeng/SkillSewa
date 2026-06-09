import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CASES } from "./homeData";

const workItems = [
  {
    image: CASES[0].image,
    title: "Business website and SEO setup",
    tag: "Website · SEO · Local business",
    description:
      "A clean website structure, improved page content, and search-friendly setup for better online visibility.",
    result: "Better online presence",
  },
  {
    image: CASES[1].image,
    title: "Digital marketing and brand support",
    tag: "Marketing · Branding · Content",
    description:
      "Practical brand materials and digital promotion support for businesses that want to reach more customers.",
    result: "Stronger customer reach",
  },
  {
    image: CASES[0].image,
    title: "Brand identity and content design",
    tag: "Branding · Design · Visual identity",
    description:
      "Logo support, brand visuals, social media design, and content direction to help businesses look more professional.",
    result: "Clearer brand image",
  },
  {
    image: CASES[1].image,
    title: "Computer accessories and setup support",
    tag: "Accessories · Hardware · Tech support",
    description:
      "Useful computer accessories, office tech products, cables, adapters, and setup support for daily business work.",
    result: "Better daily setup",
  },
];

const highlights = [
  "Website design and development",
  "SEO and digital marketing",
  "Branding and content support",
  "Computer accessories and tech products",
];

export function FeaturedWork() {
  return (
    <section
      id="work"
      className="w-full bg-[#f7f7ff] px-5 py-16 text-[#17151f] sm:px-6 md:py-24 lg:px-10 lg:py-28 xl:px-14 2xl:px-20"
    >
      <div className="w-full">
        <div className="grid gap-8 border-b border-[#27187E]/12 pb-10 md:pb-12 lg:grid-cols-[0.55fr_0.45fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#27187E]/70 sm:text-sm">
              What SkillSewa helps with
            </p>

            <h2 className="max-w-4xl text-[clamp(2rem,4vw,3.7rem)] font-black leading-[1] tracking-[-0.05em] text-[#17151f]">
              Practical digital work that supports real business needs.
            </h2>
          </div>

          <div className="max-w-2xl lg:ml-auto">
            <p className="text-sm leading-7 text-[#5f5a6d] sm:text-base md:text-lg">
              From websites and SEO to branding, marketing, automation, and
              computer accessories, SkillSewa focuses on useful solutions for
              Nepali businesses, offices, students, and everyday customers.
            </p>

            <a
              href="#services"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#27187E] transition hover:gap-3"
            >
              View all services
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>

        <div className="grid gap-8 pt-10 md:pt-12 xl:grid-cols-[0.28fr_0.72fr]">
          <div className="rounded-[26px] bg-[#27187E] p-5 text-[#f7f7ff] sm:rounded-[28px] sm:p-6 md:p-8 xl:sticky xl:top-24 xl:h-fit">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55 sm:text-sm">
              Service areas
            </p>

            <div className="mt-7 grid gap-4 sm:mt-8">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border-t border-white/14 pt-4 text-sm text-white/78"
                >
                  <CheckCircle2 className="size-4 shrink-0 text-white/80" />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-white/10 p-5 sm:mt-10">
              <p className="text-2xl font-black tracking-[-0.05em] sm:text-3xl">
                Nepal
              </p>
              <p className="mt-2 text-sm leading-6 text-white/65">
                Built for local businesses that need practical digital support,
                not complicated agency processes.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
            {workItems.map((item) => (
              <article
                key={item.title}
                className="grid overflow-hidden rounded-[24px] border border-[#27187E]/10 bg-white shadow-[0_18px_60px_rgba(39,24,126,0.06)] sm:rounded-[28px] md:grid-cols-[0.42fr_0.58fr] lg:grid-cols-1 2xl:grid-cols-[0.42fr_0.58fr]"
              >
                <div className="relative min-h-[220px] overflow-hidden bg-[#27187E]/5 sm:min-h-[260px] md:min-h-[320px] lg:min-h-[280px] 2xl:min-h-[340px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={900}
                    height={700}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col justify-between p-5 sm:p-6 md:p-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#27187E]/65">
                      {item.tag}
                    </p>

                    <h3 className="mt-4 max-w-xl text-xl font-black leading-tight tracking-[-0.035em] text-[#17151f] sm:mt-5 sm:text-2xl md:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-[#625d6f] sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#27187E]/10 pt-5 sm:mt-8">
                    <span className="text-sm font-semibold text-[#27187E]">
                      {item.result}
                    </span>

                    <a
                      href="#contact"
                      className="inline-flex size-10 items-center justify-center rounded-full bg-[#27187E] text-[#f7f7ff] transition hover:-translate-y-0.5 sm:size-11"
                      aria-label={`Contact SkillSewa for ${item.title}`}
                    >
                      <ArrowUpRight className="size-5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}