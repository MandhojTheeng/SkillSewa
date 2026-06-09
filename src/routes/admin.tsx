import {
  createFileRoute,
  Link,
  Outlet,
  useRouterState,
} from "@tanstack/react-router";
import {
  LayoutDashboard,
  LogOut,
  Package,
  PanelLeft,
  ShieldCheck,
  Store,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import logo from "@/assets/logo.png";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

const navItems = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
    description: "Overview",
  },
  {
    label: "Products",
    href: "/admin/products",
    icon: Package,
    description: "Shop backend",
  },
];

function AdminLayout() {
  const { user, signOut } = useAuth();

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  function isActive(href: string) {
    if (href === "/admin") {
      return pathname === "/admin";
    }

    return pathname.startsWith(href);
  }

  return (
    <div className="min-h-screen bg-[#f7f7ff] text-[#17151f]">
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[292px] border-r border-[#27187E]/10 bg-white lg:flex lg:flex-col">
        <div className="px-5 py-5">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-[22px] border border-[#27187E]/10 bg-[#f7f7ff] p-3 transition hover:bg-white"
          >
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-[0_10px_30px_rgba(39,24,126,0.08)]">
              <img
                src={logo}
                alt="SkillSewa logo"
                className="h-9 w-auto object-contain"
              />
            </div>

            <div className="min-w-0">
              <p className="truncate text-lg font-black tracking-[-0.035em] text-[#17151f]">
                SkillSewa
              </p>
              <p className="mt-0.5 text-xs font-bold uppercase tracking-[0.16em] text-[#27187E]/65">
                Admin panel
              </p>
            </div>
          </Link>
        </div>

        <div className="px-5 pb-4">
          <div className="rounded-[22px] bg-[#27187E] p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-white/12">
                <Store className="size-5" />
              </div>

              <div>
                <p className="text-sm font-black">Shop workspace</p>
                <p className="mt-1 text-xs leading-5 text-white/60">
                  Manage products and inventory.
                </p>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-5 py-2">
          <p className="mb-3 px-3 text-xs font-black uppercase tracking-[0.18em] text-[#625d6f]/70">
            Navigation
          </p>

          <div className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`group flex items-center justify-between gap-3 rounded-[18px] px-4 py-3.5 transition ${
                    active
                      ? "bg-[#27187E] text-white shadow-[0_16px_38px_rgba(39,24,126,0.22)]"
                      : "text-[#625d6f] hover:bg-[#f7f7ff] hover:text-[#27187E]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl transition ${
                        active
                          ? "bg-white/14 text-white"
                          : "bg-[#27187E]/8 text-[#27187E]"
                      }`}
                    >
                      <Icon className="size-5" />
                    </span>

                    <span className="min-w-0">
                      <span className="block truncate text-sm font-black">
                        {item.label}
                      </span>
                      <span
                        className={`mt-0.5 block truncate text-xs ${
                          active ? "text-white/60" : "text-[#625d6f]"
                        }`}
                      >
                        {item.description}
                      </span>
                    </span>
                  </span>

                  {active && (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-[#27187E]/10 p-5">
          <div className="rounded-[22px] border border-[#27187E]/10 bg-[#f7f7ff] p-4">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#27187E]">
                <ShieldCheck className="size-5" />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-black text-[#17151f]">
                  {user?.email || "Admin user"}
                </p>
                <p className="mt-1 text-xs text-[#625d6f]">Signed in</p>
              </div>
            </div>

            <button
              type="button"
              onClick={signOut}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-black text-[#27187E] shadow-[0_8px_24px_rgba(39,24,126,0.06)] transition hover:bg-[#27187E] hover:text-white"
            >
              <LogOut className="size-4" />
              Sign out
            </button>
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-30 border-b border-[#27187E]/10 bg-white/95 px-4 py-4 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#f7f7ff]">
              <img
                src={logo}
                alt="SkillSewa logo"
                className="h-8 w-auto object-contain"
              />
            </div>

            <div className="min-w-0">
              <p className="truncate font-black text-[#17151f]">SkillSewa</p>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#625d6f]">
                Admin panel
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={signOut}
            className="rounded-xl border border-[#27187E]/12 bg-white px-3 py-2 text-xs font-black text-[#27187E]"
          >
            Sign out
          </button>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                to={item.href}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-black ${
                  active
                    ? "bg-[#27187E] text-white"
                    : "bg-[#f7f7ff] text-[#625d6f]"
                }`}
              >
                <Icon className="size-3.5" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </header>

      <main className="min-h-screen lg:pl-[292px]">
        <div className="mx-auto max-w-[1800px] p-5 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}