import {
  ArrowRight,
  Globe2,
  Search,
  Megaphone,
  Settings,
  Monitor,
  ShieldCheck,
} from "lucide-react";
import { dashboardPreview } from "./homeData";

const mainServices = [
  {
    icon: Globe2,
    title: "Website design & development",
    body: "Modern business websites, landing pages, service pages, and online systems built for local businesses in Nepal.",
    items: ["Business websites", "Landing pages", "WordPress", "Custom frontend"],
  },
  {
    icon: Search,
    title: "SEO & online visibility",
    body: "Search-friendly setup, content structure, technical SEO, and local visibility improvements.",
    items: ["Local SEO", "On-page SEO", "Technical SEO", "Content planning"],
  },
  {
    icon: Megaphone,
    title: "Branding & digital marketing",
    body: "Practical design and promotion support to help businesses look professional and reach more customers.",
    items: ["Brand assets", "Social media", "Ad creatives", "Campaign support"],
  },
  {
    icon: Settings,
    title: "Automation & business systems",
    body: "Simple tools and workflows that reduce manual work and improve daily operations.",
    items: ["Forms", "CRM setup", "Email automation", "Dashboards"],
  },
];

const productServices = [
  "Computer accessories",
  "Keyboards and mouse",
  "Laptop accessories",
  "Office tech products",
  "Cables and adapters",
  "Setup support",
];

const quickServices = [
  "Web design",
  "WordPress",
  "SEO",
  "Branding",
  "Digital marketing",
  "Automation",
  "Computer accessories",
  "Maintenance",
  "Hosting support",
  "UI/UX",
  "Business systems",
  "Tech consultation",
];

export function Services() {
  return (
    <section
      id="services"
      className="w-full bg-[#f7f7ff] px-5 py-16 text-[#17151f] sm:px-6 md:py-24 lg:px-10 lg:py-28 xl:px-14 2xl:px-20"
    >
      <div className="w-full">
        <div className="grid gap-6 border-b border-[#27187E]/10 pb-10 md:gap-8 md:pb-12 lg:grid-cols-[0.52fr_0.48fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#27187E]/70 sm:text-sm">
              Services
            </p>

            <h2 className="max-w-4xl text-[clamp(2rem,4vw,3.8rem)] font-black leading-[1] tracking-[-0.05em]">
              Digital support and tech products for everyday business needs.
            </h2>
          </div>

          <p className="max-w-2xl text-sm leading-7 text-[#625d6f] sm:text-base md:text-lg lg:ml-auto">
            SkillSewa helps Nepali businesses with websites, SEO, branding,
            marketing, automation, and reliable computer accessories from one
            practical service partner.
          </p>
        </div>

        <div className="grid gap-6 pt-10 md:pt-12 xl:grid-cols-[0.66fr_0.34fr]">
          <div className="grid gap-6 lg:grid-cols-3">
            {mainServices.slice(0, 3).map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group rounded-[28px] border border-[#27187E]/10 bg-white p-6 shadow-[0_18px_60px_rgba(39,24,126,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(39,24,126,0.1)]"
                >
                  <div className="mb-7 flex size-12 items-center justify-center rounded-2xl bg-[#27187E]/8 text-[#27187E] transition group-hover:bg-[#27187E] group-hover:text-[#f7f7ff]">
                    <Icon className="size-6" />
                  </div>

                  <h3 className="text-2xl font-black leading-tight tracking-[-0.035em] lg:text-xl 2xl:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-[#625d6f]">
                    {service.body}
                  </p>

                  <div className="mt-7 grid gap-3 border-t border-[#27187E]/10 pt-5">
                    {service.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center justify-between gap-4 text-sm text-[#4f4a5d]"
                      >
                        <span>{item}</span>
                        <ArrowRight className="size-4 shrink-0 text-[#27187E]/60" />
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}

            {mainServices.slice(3).map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group rounded-[28px] border border-[#27187E]/10 bg-white p-6 shadow-[0_18px_60px_rgba(39,24,126,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(39,24,126,0.1)] lg:col-span-3 lg:grid lg:grid-cols-[0.32fr_0.68fr] lg:items-center lg:p-8"
                >
                  <div>
                    <div className="mb-7 flex size-12 items-center justify-center rounded-2xl bg-[#27187E]/8 text-[#27187E] transition group-hover:bg-[#27187E] group-hover:text-[#f7f7ff]">
                      <Icon className="size-6" />
                    </div>

                    <h3 className="text-2xl font-black leading-tight tracking-[-0.035em]">
                      {service.title}
                    </h3>

                    <p className="mt-4 max-w-md text-sm leading-6 text-[#625d6f]">
                      {service.body}
                    </p>
                  </div>

                  <div className="mt-7 grid gap-3 border-t border-[#27187E]/10 pt-5 sm:grid-cols-2 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    {service.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center justify-between gap-4 rounded-2xl bg-[#27187E]/[0.035] px-4 py-3 text-sm font-medium text-[#4f4a5d]"
                      >
                        <span>{item}</span>
                        <ArrowRight className="size-4 shrink-0 text-[#27187E]/60" />
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-1">
            <article className="overflow-hidden rounded-[28px] bg-[#27187E] text-[#f7f7ff]">
              <div className="p-6 md:p-8">
                <div className="mb-7 flex size-12 items-center justify-center rounded-2xl bg-white/12">
                  <Monitor className="size-6" />
                </div>

                <h3 className="text-2xl font-black leading-tight tracking-[-0.04em] sm:text-3xl">
                  Computer accessories and tech support.
                </h3>

                <p className="mt-4 text-sm leading-6 text-white/68">
                  Along with digital services, SkillSewa provides practical
                  computer accessories and tech products for offices, students,
                  local shops, and everyday users.
                </p>

                <div className="mt-7 grid gap-3">
                  {productServices.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 border-t border-white/12 pt-3 text-sm text-white/76"
                    >
                      <ShieldCheck className="size-4 shrink-0 text-white/80" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <article className="overflow-hidden rounded-[28px] border border-[#27187E]/10 bg-white shadow-[0_18px_60px_rgba(39,24,126,0.06)]">
              <img
                src={dashboardPreview}
                alt="SkillSewa digital service dashboard preview"
                width={1024}
                height={640}
                loading="lazy"
                className="h-56 w-full object-cover sm:h-64 md:h-full md:min-h-[360px] xl:h-72 xl:min-h-0"
              />

              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#27187E]/65 sm:text-sm">
                  Business systems
                </p>

                <h3 className="mt-3 text-2xl font-black tracking-[-0.035em]">
                  Simple tools for smoother operations.
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#625d6f]">
                  Forms, dashboards, automation, and digital workflows that help
                  businesses save time and manage work clearly.
                </p>
              </div>
            </article>
          </div>
        </div>

        <div className="mt-12 border-t border-[#27187E]/10 pt-8 md:mt-14">
          <div className="flex flex-wrap gap-3">
            {quickServices.map((service) => (
              <span
                key={service}
                className="rounded-full border border-[#27187E]/10 bg-white px-4 py-2 text-sm font-medium text-[#625d6f]"
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}