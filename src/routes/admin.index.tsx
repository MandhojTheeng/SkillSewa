import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  FileText,
  Package,
  ShoppingBag,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminOverview,
});

const stats = [
  {
    label: "Leads",
    value: 0,
    note: "New customer inquiries",
    icon: Users,
  },
  {
    label: "Services",
    value: 0,
    note: "Active service pages",
    icon: BriefcaseBusiness,
  },
  {
    label: "Projects",
    value: 0,
    note: "Portfolio entries",
    icon: BarChart3,
  },
  {
    label: "Blog posts",
    value: 0,
    note: "Published articles",
    icon: FileText,
  },
];

const quickActions = [
  {
    title: "Manage products",
    description: "Add products, upload images, update prices, and manage stock.",
    href: "/admin/products",
    icon: Package,
  },
  {
    title: "Check leads",
    description: "Review customer messages and support requests.",
    href: "/admin/leads",
    icon: Users,
  },
  {
    title: "Update services",
    description: "Edit service content shown on the website.",
    href: "/admin/services",
    icon: BriefcaseBusiness,
  },
];

const systemItems = [
  {
    label: "Admin access",
    value: "Active",
  },
  {
    label: "Shop backend",
    value: "Connected",
  },
  {
    label: "Product inventory",
    value: "Ready",
  },
];

function AdminOverview() {
  return (
    <div className="mx-auto max-w-[1500px] space-y-7">
      <section className="overflow-hidden rounded-[30px] border border-[#27187E]/10 bg-white shadow-[0_22px_80px_rgba(39,24,126,0.08)]">
        <div className="grid lg:grid-cols-[1fr_390px]">
          <div className="bg-[#27187E] px-6 py-8 text-white sm:px-8 lg:px-10 lg:py-11">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-white/70">
              <ShoppingBag className="size-4" />
              SkillSewa dashboard
            </div>

            <h1 className="mt-6 max-w-5xl text-[clamp(2.2rem,4.5vw,5rem)] font-black leading-[0.94] tracking-[-0.075em]">
              Manage your digital business from one place.
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/68 sm:text-base">
              Control shop products, categories, inventory, website content,
              customer leads, services, projects, and blog content from the
              SkillSewa admin panel.
            </p>
          </div>

          <div className="flex flex-col justify-between border-t border-[#27187E]/10 bg-[#f7f7ff] p-5 sm:p-6 lg:border-l lg:border-t-0">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#27187E]/60">
                Primary action
              </p>

              <Link
                to="/admin/products"
                className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#27187E]/10 bg-white p-4 shadow-[0_14px_40px_rgba(39,24,126,0.06)] transition hover:-translate-y-0.5 hover:border-[#27187E]/20 hover:shadow-[0_20px_55px_rgba(39,24,126,0.10)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#27187E] text-white">
                    <Package className="size-5" />
                  </span>

                  <div>
                    <p className="text-sm font-black text-[#17151f]">
                      Open shop backend
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#625d6f]">
                      Products, categories, stock, and frontend visibility.
                    </p>
                  </div>
                </div>

                <ArrowUpRight className="size-5 text-[#27187E]" />
              </Link>
            </div>

            <div className="mt-5 grid gap-3">
              {systemItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-xl border border-[#27187E]/10 bg-white px-4 py-3"
                >
                  <span className="text-sm font-semibold text-[#625d6f]">
                    {item.label}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#27187E]/8 px-3 py-1 text-xs font-bold text-[#27187E]">
                    <CheckCircle2 className="size-3.5" />
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.label}
              className="rounded-[22px] border border-[#27187E]/10 bg-white p-5 shadow-[0_14px_45px_rgba(39,24,126,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_60px_rgba(39,24,126,0.08)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#625d6f]">
                    {item.label}
                  </p>

                  <p className="mt-4 text-4xl font-black leading-none tracking-[-0.06em] text-[#17151f]">
                    {item.value}
                  </p>
                </div>

                <div className="flex size-11 items-center justify-center rounded-xl bg-[#27187E]/8 text-[#27187E]">
                  <Icon className="size-5" />
                </div>
              </div>

              <p className="mt-5 text-xs font-semibold text-[#625d6f]">
                {item.note}
              </p>
            </article>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.65fr_0.35fr]">
        <div className="rounded-[26px] border border-[#27187E]/10 bg-white p-5 shadow-[0_14px_45px_rgba(39,24,126,0.05)] sm:p-6">
          <div className="flex items-center justify-between gap-4 border-b border-[#27187E]/10 pb-5">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#27187E]/60">
                Quick actions
              </p>

              <h2 className="mt-1 text-xl font-black tracking-[-0.035em] text-[#17151f]">
                Common admin tasks
              </h2>
            </div>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {quickActions.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className="group rounded-2xl border border-[#27187E]/10 bg-[#f7f7ff] p-4 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_18px_50px_rgba(39,24,126,0.08)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-white text-[#27187E]">
                      <Icon className="size-5" />
                    </div>

                    <ArrowUpRight className="size-4 text-[#27187E] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  <h3 className="mt-4 text-base font-black text-[#17151f]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#625d6f]">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="rounded-[26px] border border-[#27187E]/10 bg-white p-5 shadow-[0_14px_45px_rgba(39,24,126,0.05)] sm:p-6">
          <div className="border-b border-[#27187E]/10 pb-5">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#27187E]/60">
              Activity
            </p>

            <h2 className="mt-1 text-xl font-black tracking-[-0.035em] text-[#17151f]">
              Recent updates
            </h2>
          </div>

          <div className="mt-5 space-y-4">
            {[
              "Admin account signed in successfully.",
              "Shop backend is ready for product management.",
              "Inventory module is connected to frontend shop.",
            ].map((item) => (
              <div key={item} className="flex gap-3">
                <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#27187E]/8 text-[#27187E]">
                  <Clock3 className="size-4" />
                </div>

                <p className="text-sm leading-6 text-[#625d6f]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}