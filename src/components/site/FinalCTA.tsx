import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Monitor,
  Phone,
  ShoppingBag,
} from "lucide-react";

const contactOptions = [
  "Website design",
  "SEO",
  "Digital marketing",
  "Automation",
  "Computer accessories",
  "Tech support",
];

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="w-full bg-[#f7f7ff] px-5 py-16 text-[#17151f] sm:px-6 md:py-24 lg:px-10 xl:px-14 2xl:px-20"
    >
      <div className="w-full">
        <div className="grid overflow-hidden rounded-[26px] border border-[#27187E]/10 bg-white shadow-[0_20px_70px_rgba(39,24,126,0.08)] sm:rounded-[34px] lg:grid-cols-[0.42fr_0.58fr]">
          <div className="bg-[#27187E] p-6 text-[#f7f7ff] sm:p-8 md:p-10 lg:p-12 xl:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55 sm:text-sm">
              Contact SkillSewa
            </p>

            <h2 className="mt-5 max-w-4xl text-[clamp(2rem,4vw,4rem)] font-black leading-[1] tracking-[-0.05em]">
              Tell us what you need help with.
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/68 sm:text-base md:text-lg">
              Get support for digital services, computer accessories, setup,
              maintenance, or business technology guidance in Nepal.
            </p>

            <div className="mt-8 grid gap-4 sm:mt-9 lg:grid-cols-1 xl:grid-cols-3">
              <div className="flex gap-4 border-t border-white/12 pt-4 xl:block">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/12">
                  <Monitor className="size-5" />
                </div>

                <div className="xl:mt-4">
                  <p className="font-bold text-white">Digital services</p>
                  <p className="mt-1 text-sm leading-6 text-white/62">
                    Websites, SEO, branding, marketing, and automation.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 border-t border-white/12 pt-4 xl:block">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/12">
                  <ShoppingBag className="size-5" />
                </div>

                <div className="xl:mt-4">
                  <p className="font-bold text-white">Computer accessories</p>
                  <p className="mt-1 text-sm leading-6 text-white/62">
                    Accessories, setup guidance, and practical tech products.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 border-t border-white/12 pt-4 xl:block">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/12">
                  <Phone className="size-5" />
                </div>

                <div className="xl:mt-4">
                  <p className="font-bold text-white">Support</p>
                  <p className="mt-1 text-sm leading-6 text-white/62">
                    Help before and after the service is delivered.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 md:p-10 lg:p-12 xl:p-14">
            <div className="mb-8 grid gap-5 lg:grid-cols-[0.48fr_0.52fr] lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#27187E]/65 sm:text-sm">
                  Request support
                </p>

                <h3 className="mt-3 max-w-3xl text-2xl font-black leading-tight tracking-[-0.045em] sm:text-3xl md:text-4xl">
                  Start with a simple message.
                </h3>
              </div>

              <p className="max-w-2xl text-sm leading-7 text-[#625d6f] sm:text-base">
                Choose the type of help you need and contact SkillSewa directly.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {contactOptions.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-[#27187E]/10 bg-[#27187E]/[0.025] px-4 py-3 text-sm font-medium text-[#4f4a5d]"
                >
                  <CheckCircle2 className="size-4 shrink-0 text-[#27187E]" />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 rounded-[24px] bg-[#f7f7ff] p-5 sm:rounded-[26px] md:grid-cols-2">
              <a
                href="mailto:hello@skillsewa.com"
                className="group flex items-center justify-between rounded-2xl bg-[#27187E] px-5 py-4 text-sm font-semibold text-[#f7f7ff] transition hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-3">
                  <Mail className="size-5" />
                  Email SkillSewa
                </span>
                <ArrowUpRight className="size-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#services"
                className="flex items-center justify-center rounded-2xl border border-[#27187E]/14 px-5 py-4 text-sm font-semibold text-[#27187E] transition hover:bg-[#27187E]/5"
              >
                Browse services
              </a>
            </div>

            <p className="mt-5 text-sm leading-6 text-[#625d6f]">
              Replace{" "}
              <span className="font-semibold text-[#17151f]">
                hello@skillsewa.com
              </span>{" "}
              with the real SkillSewa contact email before publishing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}