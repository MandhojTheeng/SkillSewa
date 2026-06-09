import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const footerLinks = [
  {
    title: "Services",
    links: [
      { label: "Website Design", href: "#services" },
      { label: "SEO", href: "#services" },
      { label: "Digital Marketing", href: "#services" },
      { label: "Automation", href: "#services" },
    ],
  },
  {
    title: "Shop",
    links: [
      { label: "Computer Accessories", href: "#shop" },
      { label: "Laptop Accessories", href: "#shop" },
      { label: "Keyboards & Mouse", href: "#shop" },
      { label: "Cables & Adapters", href: "#shop" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Work", href: "#work" },
      { label: "Process", href: "#process" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="w-full bg-[#27187E] text-[#f7f7ff]">
      <div className="w-full px-5 py-14 sm:px-6 md:py-16 lg:px-10 lg:py-20 xl:px-14 2xl:px-20">
        <div className="w-full">
          <div className="grid gap-10 border-b border-white/14 pb-12 lg:grid-cols-[0.56fr_0.44fr] lg:items-end lg:pb-14">
            <div>
              <a
                href="/"
                className="mb-8 inline-flex rounded-2xl bg-white px-4 py-3 shadow-[0_18px_50px_rgba(0,0,0,0.12)] transition hover:-translate-y-0.5"
                aria-label="SkillSewa home"
              >
                <img
                  src={logo}
                  alt="SkillSewa logo"
                  className="h-12 w-auto object-contain sm:h-14 md:h-16"
                />
              </a>

              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-white/45 sm:text-sm">
                SkillSewa Nepal
              </p>

              <h2 className="max-w-5xl text-[clamp(2.2rem,5vw,5.8rem)] font-black leading-[0.92] tracking-[-0.06em]">
                Digital help and tech products.
              </h2>
            </div>

            <div className="max-w-2xl lg:ml-auto">
              <p className="text-sm leading-7 text-white/64 sm:text-base md:text-lg">
                Websites, SEO, branding, marketing, automation, computer
                accessories, and practical tech support for businesses,
                students, offices, and everyday customers in Nepal.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f7f7ff] px-6 py-3.5 text-sm font-semibold text-[#27187E] transition hover:-translate-y-0.5 hover:bg-white"
                >
                  Get support
                  <ArrowUpRight className="size-4" />
                </a>

                <a
                  href="#shop"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Visit shop
                </a>
              </div>
            </div>
          </div>

          <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.7fr_0.7fr] lg:gap-12 lg:py-16 xl:grid-cols-[1.7fr_0.7fr_0.7fr_0.7fr]">
            <div>
              <p className="max-w-md text-sm leading-6 text-white/58">
                Digital services, computer accessories, and practical support
                for local businesses and everyday customers.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href="mailto:hello@skillsewa.com"
                  className="flex items-center gap-3 text-sm font-semibold text-white/70 transition hover:text-white"
                >
                  <Mail className="size-4 text-white/45" />
                  hello@skillsewa.com
                </a>

                <p className="flex items-center gap-3 text-sm text-white/56">
                  <MapPin className="size-4 text-white/45" />
                  Nepal
                </p>
              </div>
            </div>

            {footerLinks.map((column) => (
              <div key={column.title}>
                <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-white/38">
                  {column.title}
                </h4>

                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm font-medium text-white/62 transition hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-5 border-t border-white/14 pt-6 text-sm text-white/42 md:flex-row md:items-center md:justify-between">
            <p>© 2026 SkillSewa. All rights reserved.</p>

            <div className="flex flex-wrap gap-5">
              <a href="#" className="transition hover:text-white">
                Privacy
              </a>
              <a href="#" className="transition hover:text-white">
                Terms
              </a>
              <a href="#" className="transition hover:text-white">
                Support
              </a>
              <a href="#" className="transition hover:text-white">
                Facebook
              </a>
              <a href="#" className="transition hover:text-white">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}