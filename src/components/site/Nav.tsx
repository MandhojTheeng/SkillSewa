import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { supabase } from "@/integration/supabase/client";
import logo from "@/assets/logo.png";

const navItems = [
  { label: "Services", href: "/#services" },
  { label: "Shop", href: "/shop" },
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isShopPage, setIsShopPage] = useState(false);

  useEffect(() => {
    setIsShopPage(window.location.pathname === "/shop");

    supabase.auth.getSession().then(({ data }) => {
      setIsLoggedIn(Boolean(data.session));
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(Boolean(session));
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleCartClick = () => {
    if (isShopPage) {
      window.dispatchEvent(new Event("open-shop-cart"));
      return;
    }

    window.location.href = "/shop";
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsLoggedIn(false);
    setOpen(false);
    window.location.href = "/";
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#27187E]/10 bg-white/95 text-[#17151f] backdrop-blur-xl">
      <div className="flex h-20 w-full items-center justify-between px-5 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <a
          href="/"
          className="flex shrink-0 items-center"
          aria-label="SkillSewa home"
        >
          <img
            src={logo}
            alt="SkillSewa logo"
            className="h-12 w-auto object-contain sm:h-14 md:h-16"
          />
        </a>

        <div className="hidden items-center rounded-full border border-[#27187E]/10 bg-white px-2 py-2 shadow-[0_12px_45px_rgba(39,24,126,0.07)] lg:flex">
          {navItems.slice(0, 5).map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-4 py-2.5 text-sm font-semibold text-[#514a63] transition hover:bg-[#27187E]/7 hover:text-[#27187E] xl:px-5"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 sm:flex">
          {isLoggedIn ? (
            <button
              type="button"
              onClick={handleLogout}
              className="group relative hidden text-sm font-semibold text-[#514a63] transition hover:text-[#27187E] md:inline-flex"
            >
              Logout
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-[#27187E] transition-all duration-300 group-hover:w-full" />
            </button>
          ) : (
            <a
              href="/auth"
              className="group relative hidden text-sm font-semibold text-[#514a63] transition hover:text-[#27187E] md:inline-flex"
            >
              Sign in
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-[#27187E] transition-all duration-300 group-hover:w-full" />
            </a>
          )}

          <button
            type="button"
            onClick={handleCartClick}
            className="inline-flex size-11 items-center justify-center rounded-full border border-[#27187E]/12 bg-white text-[#27187E] shadow-[0_10px_30px_rgba(39,24,126,0.08)] transition hover:-translate-y-0.5 hover:bg-[#27187E] hover:text-white"
            aria-label="Open cart"
          >
            <ShoppingBag className="size-5" />
          </button>

          <a
            href="/#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#27187E] px-5 py-3 text-sm font-semibold text-[#f7f7ff] shadow-[0_14px_35px_rgba(39,24,126,0.22)] transition hover:-translate-y-0.5 hover:bg-[#1f1169] hover:shadow-[0_18px_48px_rgba(39,24,126,0.28)]"
          >
            Get support
            <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={handleCartClick}
            className="inline-flex size-11 items-center justify-center rounded-2xl border border-[#27187E]/12 bg-white text-[#27187E] shadow-[0_10px_30px_rgba(39,24,126,0.08)] transition hover:bg-[#27187E] hover:text-white"
            aria-label="Open cart"
          >
            <ShoppingBag className="size-5" />
          </button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-2xl border border-[#27187E]/12 bg-white text-[#27187E] shadow-[0_10px_30px_rgba(39,24,126,0.08)] transition hover:bg-[#27187E] hover:text-white"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={`grid bg-white transition-all duration-300 lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[#27187E]/10 px-5 pb-6 pt-4 sm:px-6">
            <div className="overflow-hidden rounded-[28px] border border-[#27187E]/10 bg-white shadow-[0_20px_60px_rgba(39,24,126,0.10)]">
              <div className="border-b border-[#27187E]/10 bg-[#f7f7ff] px-5 py-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#27187E]/65">
                  Menu
                </p>
              </div>

              <div className="grid p-2 sm:grid-cols-2">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold text-[#4f4a5d] transition hover:bg-[#27187E]/7 hover:text-[#27187E]"
                  >
                    {item.label}
                    <ArrowUpRight className="size-4 opacity-35" />
                  </a>
                ))}
              </div>

              <div className="grid gap-3 border-t border-[#27187E]/10 p-4 sm:grid-cols-2">
                {isLoggedIn ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-2xl border border-[#27187E]/12 bg-white px-4 py-3.5 text-center text-sm font-semibold text-[#27187E] transition hover:bg-[#27187E]/5"
                  >
                    Logout
                  </button>
                ) : (
                  <a
                    href="/auth"
                    onClick={() => setOpen(false)}
                    className="rounded-2xl border border-[#27187E]/12 bg-white px-4 py-3.5 text-center text-sm font-semibold text-[#27187E] transition hover:bg-[#27187E]/5"
                  >
                    Sign in
                  </a>
                )}

                <a
                  href="/#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#27187E] px-4 py-3.5 text-sm font-semibold text-[#f7f7ff]"
                >
                  Get support
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}