import { ArrowRight, CheckCircle2 } from "lucide-react";
import skillSewaHero from "@/assets/skillsewa-hero.png";

const services = [
  "Website design",
  "SEO",
  "Branding",
  "Digital marketing",
  "Automation",
  "Computer accessories",
];

const metrics = [
  ["120+", "Projects delivered"],
  ["25+", "Nepali businesses supported"],
  ["8+", "Service categories"],
];

export function Hero() {
  return (
    <section className="w-full overflow-hidden bg-[#27187E] text-[#f7f7ff]">
      <div className="grid w-full lg:min-h-[calc(100vh-88px)] lg:grid-cols-[0.48fr_0.52fr]">
        <div className="flex flex-col justify-center px-6 py-14 sm:px-10 sm:py-16 md:px-14 lg:px-20 lg:py-20">
          <div>
            <h1 className="max-w-3xl text-[clamp(3rem,8vw,6.7rem)] font-black leading-[0.9] tracking-[-0.065em]">
              Practical digital support for growing businesses.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/70 md:mt-8 md:text-lg">
              SkillSewa helps Nepali businesses build websites, improve search
              visibility, strengthen their brand, set up digital systems, and
              access useful computer accessories for daily operations.
            </p>
          </div>

          <div className="mt-10 md:mt-12 lg:mt-14">
            <div className="mb-7 grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service}
                  className="flex items-center gap-3 border-t border-white/12 pt-3 text-sm text-white/78"
                >
                  <CheckCircle2 className="size-4 shrink-0 text-white" />
                  {service}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#f7f7ff] px-6 py-3.5 text-sm font-semibold text-[#27187E] transition hover:-translate-y-0.5"
              >
                Get digital support
                <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-white/18 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore services
              </a>
            </div>
          </div>
        </div>

        <div className="relative min-h-[420px] sm:min-h-[500px] md:min-h-[560px] lg:min-h-full">
          <img
            src={skillSewaHero}
            alt="SkillSewa team working on digital services and computer accessories in Nepal"
            width={1600}
            height={900}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent lg:bg-gradient-to-r lg:from-[#27187E]/25 lg:via-transparent lg:to-black/20" />

          <div className="absolute bottom-5 left-5 right-5 rounded-[24px] border border-white/16 bg-black/35 p-5 backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-8 sm:p-6 lg:rounded-[28px]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/58">
              Built for local businesses
            </p>

            <p className="mt-3 max-w-xl text-xl font-semibold leading-7 tracking-[-0.035em] text-white sm:text-2xl sm:leading-8 md:text-3xl md:leading-9">
              Websites, SEO, branding, marketing, automation, and computer
              accessories from one trusted place.
            </p>
          </div>
        </div>
      </div>

      <div className="grid border-t border-white/12 sm:grid-cols-3">
        {metrics.map(([value, label]) => (
          <div
            key={label}
            className="border-t border-white/12 px-6 py-6 first:border-t-0 sm:border-l sm:border-t-0 sm:px-8 md:px-12 first:sm:border-l-0"
          >
            <p className="text-4xl font-black tracking-[-0.06em] text-[#f7f7ff] md:text-5xl">
              {value}
            </p>
            <p className="mt-2 text-sm text-white/58">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}