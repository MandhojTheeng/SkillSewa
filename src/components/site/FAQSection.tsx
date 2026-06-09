import { useState } from "react";
import { Minus, Plus, HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "What services does SkillSewa provide?",
    a: "SkillSewa provides website design, SEO, branding, digital marketing, automation, basic business systems, computer accessories, and tech support for businesses and everyday customers in Nepal.",
  },
  {
    q: "Do you only work with businesses?",
    a: "No. SkillSewa supports businesses, offices, students, local shops, and individual customers who need digital services, computer accessories, or technical guidance.",
  },
  {
    q: "Can I get both digital service and computer accessories from SkillSewa?",
    a: "Yes. You can get support for digital work such as websites and marketing, along with computer accessories and setup guidance from one place.",
  },
  {
    q: "Do you provide support after delivery?",
    a: "Yes. SkillSewa can help with updates, fixes, maintenance, product guidance, and improvements after the work or product is delivered.",
  },
  {
    q: "How do I start a project or request support?",
    a: "You can contact SkillSewa with your requirement. The team will understand your need, suggest a practical option, and guide you through the next steps.",
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="w-full bg-[#f7f7ff] px-5 py-16 text-[#17151f] sm:px-6 md:py-24 lg:px-10 xl:px-14 2xl:px-20"
    >
      <div className="w-full">
        <div className="grid gap-8 lg:grid-cols-[0.32fr_0.68fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <div className="mb-5 flex size-11 items-center justify-center rounded-2xl bg-[#27187E]/8 text-[#27187E]">
              <HelpCircle className="size-5" />
            </div>

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#27187E]/70">
              Questions
            </p>

            <h2 className="max-w-3xl text-[clamp(2rem,4vw,3.8rem)] font-black leading-[1] tracking-[-0.05em]">
              Answers before you contact us.
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-6 text-[#625d6f] md:text-base md:leading-7">
              Quick answers about SkillSewa’s digital services, computer
              accessories, support, and process.
            </p>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center justify-center rounded-full bg-[#27187E] px-5 py-3 text-sm font-semibold text-[#f7f7ff] transition hover:-translate-y-0.5"
            >
              Contact support
            </a>
          </div>

          <div className="overflow-hidden rounded-[26px] border border-[#27187E]/10 bg-white shadow-[0_18px_60px_rgba(39,24,126,0.06)] sm:rounded-[32px]">
            {faqs.map((faq, index) => {
              const isOpen = open === index;

              return (
                <div
                  key={faq.q}
                  className="border-t border-[#27187E]/10 first:border-t-0"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="group flex w-full items-start justify-between gap-5 px-5 py-6 text-left transition hover:bg-[#27187E]/[0.025] sm:px-7 md:px-8 lg:px-10"
                    aria-expanded={isOpen}
                  >
                    <div className="flex gap-4 md:gap-5">
                      <span className="hidden min-w-7 text-sm font-semibold tracking-[0.16em] text-[#27187E]/45 sm:block">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="text-base font-black leading-7 tracking-[-0.025em] text-[#17151f] transition group-hover:text-[#27187E] md:text-xl lg:text-2xl">
                        {faq.q}
                      </span>
                    </div>

                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#27187E]/12 text-[#27187E] transition group-hover:bg-[#27187E] group-hover:text-[#f7f7ff]">
                      {isOpen ? (
                        <Minus className="size-4" />
                      ) : (
                        <Plus className="size-4" />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-5xl px-5 pb-6 text-sm leading-7 text-[#625d6f] sm:pl-[4.7rem] sm:pr-8 md:text-base lg:pl-[5.8rem] lg:pr-10">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}