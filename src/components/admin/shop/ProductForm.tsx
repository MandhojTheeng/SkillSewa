import type { Dispatch, FormEvent, SetStateAction } from "react";
import { Eye, ImagePlus, Package, Save, X } from "lucide-react";
import type { ProductCategory, ProductFormData } from "@/lib/shop";
import { ProductImageUpload } from "@/components/admin/shop/ProductImageUpload";

type ProductFormProps = {
  productForm: ProductFormData;
  setProductForm: Dispatch<SetStateAction<ProductFormData>>;
  categoryOptions: ProductCategory[];
  editingProductId: string | null;
  savingProduct: boolean;
  onSubmit: (event: FormEvent) => void;
  onReset: () => void;
};

function getSelectedCategoryName(
  categoryOptions: ProductCategory[],
  categoryId: string
) {
  return (
    categoryOptions.find((category) => category.id === categoryId)?.name ||
    "No category selected"
  );
}

const inputClass =
  "h-11 w-full rounded-lg border border-[#27187E]/12 bg-white px-3.5 text-sm font-medium text-[#17151f] outline-none transition placeholder:text-[#8a8498] focus:border-[#27187E] focus:ring-3 focus:ring-[#27187E]/10";

const labelClass = "mb-2 block text-sm font-bold text-[#17151f]";

export function ProductForm({
  productForm,
  setProductForm,
  categoryOptions,
  editingProductId,
  savingProduct,
  onSubmit,
  onReset,
}: ProductFormProps) {
  const selectedCategoryName = getSelectedCategoryName(
    categoryOptions,
    productForm.category_id
  );

  const isOutOfStock = Number(productForm.stock) <= 0;

  return (
    <form onSubmit={onSubmit} className="flex h-full flex-col bg-white">
      <div className="grid flex-1 overflow-hidden xl:grid-cols-[1fr_360px]">
        <div className="overflow-y-auto p-5 [scrollbar-width:none] sm:p-6 [&::-webkit-scrollbar]:hidden">
          <div className="mb-6">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#27187E]/65">
              Product information
            </p>

            <h3 className="mt-2 text-2xl font-black tracking-[-0.045em] text-[#17151f]">
              {editingProductId ? "Edit product details" : "Add new product"}
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#625d6f]">
              These fields control how the product appears on the frontend shop
              card.
            </p>
          </div>

          <div className="grid gap-5">
            <div>
              <label className={labelClass}>Product name</label>
              <input
                value={productForm.name}
                onChange={(event) =>
                  setProductForm((prev) => ({
                    ...prev,
                    name: event.target.value,
                  }))
                }
                className={inputClass}
                placeholder="Wireless Keyboard and Mouse Combo"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Category</label>
                <select
                  value={productForm.category_id}
                  onChange={(event) =>
                    setProductForm((prev) => ({
                      ...prev,
                      category_id: event.target.value,
                    }))
                  }
                  className={inputClass}
                >
                  <option value="">Select category</option>
                  {categoryOptions.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Badge</label>
                <input
                  value={productForm.badge}
                  onChange={(event) =>
                    setProductForm((prev) => ({
                      ...prev,
                      badge: event.target.value,
                    }))
                  }
                  className={inputClass}
                  placeholder="Popular, Best value, New"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Selling price</label>
                <input
                  type="number"
                  min="0"
                  value={productForm.price}
                  onChange={(event) =>
                    setProductForm((prev) => ({
                      ...prev,
                      price: Number(event.target.value),
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Old price</label>
                <input
                  type="number"
                  min="0"
                  value={productForm.old_price ?? ""}
                  onChange={(event) =>
                    setProductForm((prev) => ({
                      ...prev,
                      old_price: event.target.value
                        ? Number(event.target.value)
                        : null,
                    }))
                  }
                  className={inputClass}
                  placeholder="Optional"
                />
              </div>

              <div>
                <label className={labelClass}>Stock</label>
                <input
                  type="number"
                  min="0"
                  value={productForm.stock}
                  onChange={(event) =>
                    setProductForm((prev) => ({
                      ...prev,
                      stock: Number(event.target.value),
                    }))
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Product description</label>
              <textarea
                value={productForm.description}
                onChange={(event) =>
                  setProductForm((prev) => ({
                    ...prev,
                    description: event.target.value,
                  }))
                }
                rows={4}
                className="w-full resize-none rounded-lg border border-[#27187E]/12 bg-white px-3.5 py-3 text-sm font-medium leading-6 text-[#17151f] outline-none transition placeholder:text-[#8a8498] focus:border-[#27187E] focus:ring-3 focus:ring-[#27187E]/10"
                placeholder="Short product description shown on the shop product card."
              />
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2">
                <ImagePlus className="size-4 text-[#27187E]" />
                <label className="text-sm font-bold text-[#17151f]">
                  Product image
                </label>
              </div>

              <ProductImageUpload
                value={productForm.image_url}
                onChange={(imageUrl) =>
                  setProductForm((prev) => ({
                    ...prev,
                    image_url: imageUrl,
                  }))
                }
              />
            </div>

            <label className="flex items-center justify-between rounded-xl border border-[#27187E]/10 bg-[#f7f7ff] px-4 py-3">
              <div>
                <p className="text-sm font-bold text-[#17151f]">
                  Show on frontend shop
                </p>
                <p className="mt-1 text-xs text-[#625d6f]">
                  Disable this if the product should stay hidden.
                </p>
              </div>

              <input
                type="checkbox"
                checked={productForm.is_active}
                onChange={(event) =>
                  setProductForm((prev) => ({
                    ...prev,
                    is_active: event.target.checked,
                  }))
                }
                className="size-4"
              />
            </label>
          </div>
        </div>

        <aside className="border-t border-[#27187E]/10 bg-[#f7f7ff] p-5 sm:p-6 xl:border-l xl:border-t-0">
          <div className="xl:sticky xl:top-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="size-5 text-[#27187E]" />
                <h3 className="text-lg font-black tracking-[-0.035em] text-[#17151f]">
                  Live preview
                </h3>
              </div>

              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#27187E]">
                Shop card
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#27187E]/10 bg-white shadow-[0_18px_60px_rgba(39,24,126,0.08)]">
              <div className="relative h-52 bg-[#f7f7ff] p-5">
                {productForm.image_url ? (
                  <img
                    src={productForm.image_url}
                    alt={productForm.name || "Product preview"}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-center">
                    <div>
                      <Package className="mx-auto size-9 text-[#27187E]" />
                      <p className="mt-3 text-sm font-bold text-[#27187E]">
                        Image preview
                      </p>
                    </div>
                  </div>
                )}

                {productForm.badge && (
                  <span className="absolute left-4 top-4 rounded bg-[#27187E] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                    {productForm.badge}
                  </span>
                )}

                {isOutOfStock && (
                  <span className="absolute right-4 top-4 rounded bg-[#17151f] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                    Out of stock
                  </span>
                )}
              </div>

              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#27187E]/60">
                  {selectedCategoryName}
                </p>

                <h3 className="mt-3 min-h-[44px] text-base font-bold leading-6 text-[#17151f]">
                  {productForm.name || "Product name"}
                </h3>

                <p className="mt-3 min-h-[44px] text-sm leading-6 text-[#625d6f]">
                  {productForm.description ||
                    "Product description will appear here."}
                </p>

                <div className="mt-4">
                  <div className="flex items-end gap-2">
                    <span className="text-sm font-semibold text-[#625d6f]">
                      Rs.
                    </span>

                    <span className="text-3xl font-black tracking-[-0.04em] text-[#17151f]">
                      {Number(productForm.price || 0).toLocaleString()}
                    </span>
                  </div>

                  {productForm.old_price ? (
                    <p className="mt-1 text-sm text-[#625d6f]">
                      M.R.P:{" "}
                      <span className="line-through">
                        Rs. {Number(productForm.old_price).toLocaleString()}
                      </span>
                    </p>
                  ) : null}
                </div>

                <div className="mt-4 text-sm">
                  {isOutOfStock ? (
                    <span className="font-semibold text-[#17151f]">
                      Out of stock
                    </span>
                  ) : (
                    <span className="font-semibold text-[#27187E]">
                      In stock ({productForm.stock} left)
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <div className="flex flex-col gap-3 border-t border-[#27187E]/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-end">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#27187E]/12 bg-white px-5 py-2.5 text-sm font-bold text-[#27187E] transition hover:bg-[#27187E]/5"
        >
          <X className="size-4" />
          Cancel
        </button>

        <button
          type="submit"
          disabled={savingProduct}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#27187E] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#1f1169] disabled:opacity-60"
        >
          <Save className="size-4" />
          {savingProduct
            ? "Saving..."
            : editingProductId
              ? "Save changes"
              : "Save product"}
        </button>
      </div>
    </form>
  );
}