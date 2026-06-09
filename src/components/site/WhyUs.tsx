import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Headphones,
  Monitor,
  ShoppingBag,
  Wrench,
} from "lucide-react";

const reasons = [
  {
    icon: Globe2,
    title: "Digital services in one place",
    body: "Websites, SEO, branding, marketing, and automation handled clearly from planning to delivery.",
  },
  {
    icon: ShoppingBag,
    title: "Computer accessories available",
    body: "Useful tech products and accessories for businesses, students, offices, and daily users.",
  },
  {
    icon: Wrench,
    title: "Practical setup support",
    body: "Help with installation, setup, fixes, updates, and basic technical guidance when needed.",
  },
  {
    icon: Headphones,
    title: "Support after delivery",
    body: "Ongoing help for website updates, product guidance, maintenance, and service improvements.",
  },
];

const benefits = [
  "Local Nepal-focused service",
  "Clear pricing and communication",
  "Digital service + tech product support",
  "Useful solutions for small businesses",
];

export function WhyUs() {
  return (
    <section
      id="studio"
      className="w-full bg-[#f7f7ff] px-5 py-16 text-[#17151f] sm:px-6 md:py-24 lg:px-10 lg:py-28 xl:px-14 2xl:px-20"
    >
      <div className="w-full">
        <div className="grid gap-10 xl:grid-cols-[0.34fr_0.66fr] xl:items-start">
          <div className="xl:sticky xl:top-24">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#27187E]/70 sm:text-sm">
              Why choose SkillSewa
            </p>

            <h2 className="max-w-4xl text-[clamp(2rem,4vw,3.8rem)] font-black leading-[1] tracking-[-0.05em]">
              Simple, reliable support for digital and tech needs.
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-[#625d6f] sm:text-base md:text-lg">
              SkillSewa is built for Nepali businesses and everyday customers
              who need practical digital services, useful computer accessories,
              and support that is easy to understand.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row xl:flex-col 2xl:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#27187E] px-6 py-3.5 text-sm font-semibold text-[#f7f7ff] transition hover:-translate-y-0.5"
              >
                Get support
                <ArrowRight className="size-4" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-[#27187E]/16 px-6 py-3.5 text-sm font-semibold text-[#27187E] transition hover:bg-[#27187E]/5"
              >
                View services
              </a>
            </div>
          </div>

          <div>
            <div className="grid gap-5 sm:gap-6 md:grid-cols-2 2xl:grid-cols-4">
              {reasons.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="rounded-[24px] border border-[#27187E]/10 bg-white p-5 shadow-[0_18px_60px_rgba(39,24,126,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(39,24,126,0.1)] sm:rounded-[28px] sm:p-6"
                  >
                    <div className="mb-6 flex size-11 items-center justify-center rounded-2xl bg-[#27187E]/8 text-[#27187E] sm:size-12">
                      <Icon className="size-5 sm:size-6" />
                    </div>

                    <h3 className="text-xl font-black leading-tight tracking-[-0.035em]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-[#625d6f]">
                      {item.body}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-6 rounded-[24px] bg-[#27187E] p-5 text-[#f7f7ff] sm:rounded-[28px] sm:p-6 md:p-8">
              <div className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:items-center">
                <div>
                  <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-white/12">
                    <Monitor className="size-6" />
                  </div>

                  <h3 className="max-w-3xl text-2xl font-black leading-tight tracking-[-0.045em] sm:text-3xl md:text-4xl lg:text-3xl 2xl:text-4xl">
                    Built for local businesses, offices, and everyday users.
                  </h3>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-center gap-3 border-t border-white/12 pt-3 text-sm text-white/76 sm:border sm:border-white/12 sm:p-4 sm:first:border"
                    >
                      <CheckCircle2 className="size-4 shrink-0 text-white/80" />
                      {benefit}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {[
                ["Digital", "Website, SEO, branding, marketing"],
                ["Products", "Computer accessories and tech items"],
                ["Support", "Setup, updates, and guidance"],
              ].map(([title, body]) => (
                <div
                  key={title}
                  className="rounded-[24px] border border-[#27187E]/10 bg-white p-5"
                >
                  <p className="text-2xl font-black tracking-[-0.05em] text-[#27187E] md:text-3xl">
                    {title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#625d6f]">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}