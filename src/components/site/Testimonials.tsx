import { Quote } from "lucide-react";
import testimonial from "@/assets/testimonial.png";
import testimonial2 from "@/assets/testimonial2.png";
import testimonial3 from "@/assets/testimonial3.png";

const testimonials = [
  {
    image: testimonial,
    quote:
      "SkillSewa helped us create a proper website for our business and explained the SEO setup clearly. The work was simple to understand and useful for us.",
    name: "Aarav Shrestha",
    role: "Small business owner, Kathmandu",
    service: "Website & SEO",
  },
  {
    image: testimonial2,
    quote:
      "We bought computer accessories for our office and also received help with our online setup. It was convenient because both services were handled from one place.",
    name: "Nisha Tamang",
    role: "Office administrator, Lalitpur",
    service: "Accessories & digital support",
  },
  {
    image: testimonial3,
    quote:
      "SkillSewa helped us improve our social media design and website content. The suggestions were practical and suitable for our local customers.",
    name: "Suman K.C.",
    role: "Retail shop owner, Bhaktapur",
    service: "Branding & marketing",
  },
];

export function Testimonials() {
  return (
    <section className="w-full bg-[#f7f7ff] px-5 py-16 text-[#17151f] sm:px-6 md:py-24 lg:px-10 lg:py-28 xl:px-14 2xl:px-20">
      <div className="w-full">
        <div className="mb-10 grid gap-6 border-b border-[#27187E]/10 pb-10 sm:mb-12 md:pb-12 lg:mb-14 lg:grid-cols-[0.52fr_0.48fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#27187E]/65 sm:text-sm">
              Customer feedback
            </p>

            <h2 className="max-w-4xl text-[clamp(2rem,4vw,3.8rem)] font-black leading-[1] tracking-[-0.05em]">
              Support that feels useful after the work is done.
            </h2>
          </div>

          <p className="max-w-2xl text-sm leading-7 text-[#625d6f] sm:text-base md:text-lg lg:ml-auto">
            SkillSewa works with businesses and everyday customers who need
            websites, SEO, marketing, automation, computer accessories, and
            practical support in Nepal.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="flex min-h-full overflow-hidden rounded-[26px] border border-[#27187E]/10 bg-white shadow-[0_18px_60px_rgba(39,24,126,0.06)] sm:rounded-[34px]"
            >
              <div className="grid w-full md:grid-rows-[auto_1fr]">
                <div className="relative h-72 overflow-hidden bg-[#27187E]/5 sm:h-80 md:h-72 lg:h-80 xl:h-96">
                  <img
                    src={item.image}
                    alt={`${item.name}, ${item.role}`}
                    width={900}
                    height={900}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#27187E] backdrop-blur-md sm:left-4 sm:top-4">
                    {item.service}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 md:p-7 lg:p-8">
                  <div>
                    <div className="mb-5 flex justify-end">
                      <Quote className="size-7 text-[#27187E]/18 sm:size-8" />
                    </div>

                    <blockquote className="text-lg font-black leading-[1.3] tracking-[-0.035em] text-[#17151f] sm:text-xl md:text-2xl xl:text-[1.6rem]">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="mt-8 border-t border-[#27187E]/10 pt-5">
                    <div className="font-bold text-[#17151f]">{item.name}</div>
                    <div className="mt-1 text-sm leading-5 text-[#625d6f]">
                      {item.role}
                    </div>
                  </figcaption>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}