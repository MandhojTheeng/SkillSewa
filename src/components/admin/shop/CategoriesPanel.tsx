import { Edit, Trash2 } from "lucide-react";
import type { ProductCategory } from "@/lib/shop";

type CategoriesPanelProps = {
  categories: ProductCategory[];
  loading: boolean;
  onEdit: (category: ProductCategory) => void;
  onDelete: (id: string) => void;
};

export function CategoriesPanel({
  categories,
  loading,
  onEdit,
  onDelete,
}: CategoriesPanelProps) {
  return (
    <div className="rounded-[28px] border border-[#27187E]/10 bg-white shadow-[0_18px_60px_rgba(39,24,126,0.06)]">
      <div className="border-b border-[#27187E]/10 p-6">
        <h2 className="text-xl font-black tracking-[-0.035em]">Categories</h2>
        <p className="mt-1 text-sm text-[#625d6f]">
          Edit or remove shop categories.
        </p>
      </div>

      <div className="divide-y divide-[#27187E]/10">
        {categories.map((category) => (
          <div key={category.id} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-bold text-[#17151f]">{category.name}</p>
                <p className="mt-1 text-xs text-[#625d6f]">
                  /{category.slug}
                </p>
                <p className="mt-2 text-sm leading-6 text-[#625d6f]">
                  {category.description || "No description"}
                </p>

                <span
                  className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                    category.is_active
                      ? "bg-[#27187E]/8 text-[#27187E]"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {category.is_active ? "Active" : "Inactive"}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onEdit(category)}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-[#27187E]/12 text-[#27187E] transition hover:bg-[#27187E]/5"
                >
                  <Edit className="size-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onDelete(category.id)}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-red-100 text-red-600 transition hover:bg-red-50"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {!loading && categories.length === 0 && (
          <div className="p-6 text-center text-sm text-[#625d6f]">
            No categories found.
          </div>
        )}
      </div>
    </div>
  );
}