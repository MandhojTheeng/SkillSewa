import {
  ArrowRight,
  ClipboardCheck,
  Headphones,
  MessageCircle,
  PackageCheck,
  Settings2,
} from "lucide-react";

const processSteps = [
  {
    icon: MessageCircle,
    no: "01",
    title: "Tell us what you need",
    body: "Share whether you need a website, SEO, branding, marketing, automation, computer accessories, or general tech support.",
  },
  {
    icon: ClipboardCheck,
    no: "02",
    title: "Get a clear recommendation",
    body: "We review your requirement and suggest a practical option based on your budget, timeline, and business goal.",
  },
  {
    icon: Settings2,
    no: "03",
    title: "We prepare the solution",
    body: "For digital services, we design, build, and configure the work. For accessories, we help choose the right product.",
  },
  {
    icon: PackageCheck,
    no: "04",
    title: "Delivery and setup",
    body: "We deliver the final work or product, complete the setup where needed, and explain the important details clearly.",
  },
  {
    icon: Headphones,
    no: "05",
    title: "Ongoing support",
    body: "After delivery, we help with updates, fixes, maintenance, product guidance, and future improvements.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative w-full overflow-hidden bg-[#f7f7ff] px-5 py-16 text-[#17151f] sm:px-6 md:py-24 lg:px-10 lg:py-28 xl:px-14 2xl:px-20"
    >
      <div className="w-full">
        <div className="mb-10 grid gap-6 border-b border-[#27187E]/10 pb-10 md:mb-12 md:pb-12 lg:grid-cols-[0.52fr_0.48fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#27187E]/70 sm:text-sm">
              How SkillSewa works
            </p>

            <h2 className="max-w-4xl text-[clamp(2rem,4vw,3.8rem)] font-black leading-[1] tracking-[-0.05em]">
              From request to delivery, the process stays simple.
            </h2>
          </div>

          <p className="max-w-2xl text-sm leading-7 text-[#625d6f] sm:text-base md:text-lg lg:ml-auto">
            A clear process for businesses, students, offices, shops, and
            everyday customers who need digital services or computer
            accessories without confusion.
          </p>
        </div>

        <div className="grid gap-8 xl:grid-cols-[0.28fr_0.72fr]">
          <aside className="xl:sticky xl:top-24 xl:h-fit">
            <div className="rounded-[26px] bg-[#27187E] p-5 text-[#f7f7ff] sm:rounded-[32px] sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55 sm:text-sm">
                Service path
              </p>

              <h3 className="mt-5 text-2xl font-black leading-tight tracking-[-0.045em] sm:text-3xl">
                Clear steps without complicated agency process.
              </h3>

              <p className="mt-4 text-sm leading-6 text-white/65">
                Share your need, get a clear recommendation, and receive support
                through delivery, setup, and future updates.
              </p>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#f7f7ff] px-5 py-3 text-sm font-semibold text-[#27187E] transition hover:-translate-y-0.5"
              >
                Start request
                <ArrowRight className="size-4" />
              </a>
            </div>
          </aside>

          <div className="relative">
            <div className="absolute left-[22px] top-0 hidden h-full w-px bg-[#27187E]/14 lg:block" />

            <div className="grid gap-5 sm:gap-6">
              {processSteps.map((step) => {
                const Icon = step.icon;

                return (
                  <article
                    key={step.no}
                    className="relative grid gap-5 lg:grid-cols-[64px_1fr]"
                  >
                    <div className="relative z-10 hidden lg:block">
                      <div className="flex size-11 items-center justify-center rounded-full border border-[#27187E]/15 bg-[#f7f7ff] text-[#27187E] shadow-[0_8px_30px_rgba(39,24,126,0.08)]">
                        <Icon className="size-5" />
                      </div>
                    </div>

                    <div className="group h-full overflow-hidden rounded-[24px] border border-[#27187E]/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(39,24,126,0.1)] sm:rounded-[30px]">
                      <div className="grid h-full md:grid-cols-[0.22fr_0.78fr]">
                        <div className="flex items-center justify-between border-b border-[#27187E]/10 bg-[#27187E]/[0.04] p-5 sm:p-6 md:block md:border-b-0 md:border-r">
                          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#27187E]/55 sm:text-sm">
                            Step
                          </span>

                          <p className="text-4xl font-black tracking-[-0.07em] text-[#27187E] sm:text-5xl md:mt-5 md:text-6xl">
                            {step.no}
                          </p>
                        </div>

                        <div className="p-5 sm:p-6 md:p-8">
                          <div className="mb-5 flex size-11 items-center justify-center rounded-2xl bg-[#27187E]/8 text-[#27187E] lg:hidden">
                            <Icon className="size-5" />
                          </div>

                          <h3 className="text-xl font-black leading-tight tracking-[-0.035em] text-[#17151f] sm:text-2xl md:text-3xl">
                            {step.title}
                          </h3>

                          <p className="mt-4 max-w-5xl text-sm leading-7 text-[#625d6f] sm:text-base">
                            {step.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}