import { LOGOS } from "./homeData";

export function Logos() {
  const row = [...LOGOS, ...LOGOS];
  return (
    <section className="py-10 border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex items-center gap-10">
        <span className="font-mono-label text-muted hidden md:block whitespace-nowrap">
          In good company
        </span>
        <div className="flex-1 overflow-hidden">
          <div className="flex gap-16 animate-marquee whitespace-nowrap opacity-50">
            {row.map((l, i) => (
              <span key={i} className="font-display text-xl tracking-tight">
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

