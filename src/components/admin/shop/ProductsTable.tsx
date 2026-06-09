import { Edit, Package, Trash2 } from "lucide-react";
import type { Product } from "@/lib/shop";

type ProductsTableProps = {
  products: Product[];
  loading: boolean;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  onToggle: (product: Product) => void;
};

export function ProductsTable({
  products,
  loading,
  onEdit,
  onDelete,
  onToggle,
}: ProductsTableProps) {
  return (
    <div className="rounded-[28px] border border-[#27187E]/10 bg-white shadow-[0_18px_60px_rgba(39,24,126,0.06)]">
      <div className="flex items-center justify-between gap-4 border-b border-[#27187E]/10 p-6">
        <div>
          <h2 className="text-xl font-black tracking-[-0.035em]">Products</h2>
          <p className="mt-1 text-sm text-[#625d6f]">
            Product stock automatically decreases after checkout order.
          </p>
        </div>

        <Package className="size-6 text-[#27187E]" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-[#f7f7ff] text-xs uppercase tracking-[0.14em] text-[#625d6f]">
            <tr>
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-[#625d6f]">
                  Loading products...
                </td>
              </tr>
            ) : products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-[#625d6f]">
                  No products found.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="border-t border-[#27187E]/10">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-14 overflow-hidden rounded-2xl bg-[#f7f7ff]">
                        {product.image_url ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[#27187E]">
                            <Package className="size-5" />
                          </div>
                        )}
                      </div>

                      <div>
                        <p className="font-bold text-[#17151f]">
                          {product.name}
                        </p>
                        <p className="mt-1 line-clamp-1 max-w-xs text-xs text-[#625d6f]">
                          {product.description || "No description"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-[#625d6f]">
                    {product.product_categories?.name || "No category"}
                  </td>

                  <td className="px-6 py-4">
                    <p className="font-bold text-[#17151f]">
                      Rs. {Number(product.price).toLocaleString()}
                    </p>

                    {product.old_price && (
                      <p className="text-xs text-[#625d6f] line-through">
                        Rs. {Number(product.old_price).toLocaleString()}
                      </p>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    {product.stock <= 0 ? (
                      <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                        Out of stock
                      </span>
                    ) : (
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                        {product.stock} in stock
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => onToggle(product)}
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        product.is_active
                          ? "bg-[#27187E]/8 text-[#27187E]"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {product.is_active ? "Active" : "Inactive"}
                    </button>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(product)}
                        className="inline-flex size-9 items-center justify-center rounded-full border border-[#27187E]/12 text-[#27187E] transition hover:bg-[#27187E]/5"
                      >
                        <Edit className="size-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(product.id)}
                        className="inline-flex size-9 items-center justify-center rounded-full border border-red-100 text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}