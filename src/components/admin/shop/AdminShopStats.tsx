import {
  AlertTriangle,
  Boxes,
  CheckCircle2,
  PackageSearch,
} from "lucide-react";

type AdminShopStatsProps = {
  totalProducts: number;
  activeProducts: number;
  outOfStockProducts: number;
  totalStock: number;
};

export function AdminShopStats({
  totalProducts,
  activeProducts,
  outOfStockProducts,
  totalStock,
}: AdminShopStatsProps) {
  const activeRate =
    totalProducts > 0 ? Math.round((activeProducts / totalProducts) * 100) : 0;

  const stockHealth =
    totalProducts > 0
      ? Math.round(((totalProducts - outOfStockProducts) / totalProducts) * 100)
      : 0;

  const stats = [
    {
      label: "Total products",
      value: totalProducts,
      helper: `${activeProducts} active`,
      icon: PackageSearch,
      progress: totalProducts > 0 ? 100 : 0,
    },
    {
      label: "Active products",
      value: activeProducts,
      helper: `${activeRate}% visible`,
      icon: CheckCircle2,
      progress: activeRate,
    },
    {
      label: "Out of stock",
      value: outOfStockProducts,
      helper: outOfStockProducts > 0 ? "Needs restock" : "All stocked",
      icon: AlertTriangle,
      progress:
        totalProducts > 0
          ? Math.round((outOfStockProducts / totalProducts) * 100)
          : 0,
    },
    {
      label: "Total stock",
      value: totalStock,
      helper: `${stockHealth}% stock health`,
      icon: Boxes,
      progress: stockHealth,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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

            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-[#27187E]">
                {item.helper}
              </span>

              <span className="text-xs font-semibold text-[#625d6f]">
                {Math.min(item.progress, 100)}%
              </span>
            </div>

            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#27187E]/8">
              <div
                className="h-full rounded-full bg-[#27187E] transition-all duration-700"
                style={{ width: `${Math.min(item.progress, 100)}%` }}
              />
            </div>
          </article>
        );
      })}
    </div>
  );
}