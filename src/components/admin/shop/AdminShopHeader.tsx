import {
  FolderPlus,
  PackagePlus,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";

type AdminShopHeaderProps = {
  onRefresh: () => void;
  onAddProduct: () => void;
  onAddCategory: () => void;
};

export function AdminShopHeader({
  onRefresh,
  onAddProduct,
  onAddCategory,
}: AdminShopHeaderProps) {
  return (
    <div className="overflow-hidden rounded-[30px] border border-[#27187E]/10 bg-white shadow-[0_22px_80px_rgba(39,24,126,0.08)]">
      <div className="grid gap-0 lg:grid-cols-[1fr_390px]">
        <div className="bg-[#27187E] px-6 py-8 text-white sm:px-8 lg:px-10 lg:py-11">
          

          <h1 className="mt-6 max-w-5xl text-[clamp(2.1rem,4.4vw,5rem)] font-black leading-[0.94] tracking-[-0.075em]">
            Manage products, categories, and inventory.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/68 sm:text-base">
            Create shop products, organize categories, upload images, update
            prices, and control frontend product visibility.
          </p>
        </div>

        <div className="flex flex-col justify-between border-t border-[#27187E]/10 bg-[#f7f7ff] p-5 sm:p-6 lg:border-l lg:border-t-0">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#27187E]/60">
              Quick actions
            </p>

            <div className="mt-4 grid gap-3">
              <button
                type="button"
                onClick={onAddProduct}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#27187E]/10 bg-white p-4 text-left shadow-[0_14px_40px_rgba(39,24,126,0.06)] transition hover:-translate-y-0.5 hover:border-[#27187E]/20 hover:shadow-[0_20px_55px_rgba(39,24,126,0.10)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#27187E] text-white">
                    <PackagePlus className="size-5" />
                  </span>

                  <div>
                    <p className="text-sm font-black text-[#17151f]">
                      Add product
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#625d6f]">
                      Add item, image, price, and stock.
                    </p>
                  </div>
                </div>

                <span className="text-xl font-black text-[#27187E] transition group-hover:translate-x-0.5">
                  +
                </span>
              </button>

              <button
                type="button"
                onClick={onAddCategory}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#27187E]/10 bg-white p-4 text-left shadow-[0_14px_40px_rgba(39,24,126,0.06)] transition hover:-translate-y-0.5 hover:border-[#27187E]/20 hover:shadow-[0_20px_55px_rgba(39,24,126,0.10)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#27187E]/8 text-[#27187E]">
                    <FolderPlus className="size-5" />
                  </span>

                  <div>
                    <p className="text-sm font-black text-[#17151f]">
                      Add category
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#625d6f]">
                      Create product department.
                    </p>
                  </div>
                </div>

                <span className="text-xl font-black text-[#27187E] transition group-hover:translate-x-0.5">
                  +
                </span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#27187E]/12 bg-white px-5 py-3 text-sm font-bold text-[#27187E] transition hover:bg-[#27187E]/5"
          >
            <RefreshCw className="size-4" />
            Refresh data
          </button>
        </div>
      </div>

      <div className="grid border-t border-[#27187E]/10 bg-white sm:grid-cols-3">
        {[
          ["Inventory", "Track stock quantity and product availability."],
          ["Categories", "Control shop departments and product grouping."],
          ["Frontend", "Active products appear directly in the shop page."],
        ].map(([title, text]) => (
          <div
            key={title}
            className="border-t border-[#27187E]/10 p-5 first:border-t-0 sm:border-l sm:border-t-0 sm:first:border-l-0"
          >
            <p className="text-sm font-black text-[#17151f]">{title}</p>
            <p className="mt-1 text-xs leading-5 text-[#625d6f]">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}