import type { Dispatch, FormEvent, SetStateAction } from "react";
import { Plus, Save, X } from "lucide-react";
import type { CategoryFormData } from "@/lib/shop";
import { slugify } from "@/components/admin/shop/adminShopConfig";

type CategoryFormProps = {
  categoryForm: CategoryFormData;
  setCategoryForm: Dispatch<SetStateAction<CategoryFormData>>;
  editingCategoryId: string | null;
  savingCategory: boolean;
  onSubmit: (event: FormEvent) => void;
  onReset: () => void;
};

export function CategoryForm({
  categoryForm,
  setCategoryForm,
  editingCategoryId,
  savingCategory,
  onSubmit,
  onReset,
}: CategoryFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[28px] border border-[#27187E]/10 bg-white p-6 shadow-[0_18px_60px_rgba(39,24,126,0.06)]"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black tracking-[-0.035em]">
            {editingCategoryId ? "Update category" : "Create category"}
          </h2>
          <p className="mt-1 text-sm text-[#625d6f]">
            Manage product categories.
          </p>
        </div>

        {editingCategoryId && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex size-10 items-center justify-center rounded-full border border-[#27187E]/12 text-[#27187E] transition hover:bg-[#27187E]/5"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-semibold">
            Category name
          </label>
          <input
            value={categoryForm.name}
            onChange={(event) => {
              const name = event.target.value;

              setCategoryForm((prev) => ({
                ...prev,
                name,
                slug: prev.slug ? prev.slug : slugify(name),
              }));
            }}
            className="h-12 w-full rounded-2xl border border-[#27187E]/10 bg-[#f7f7ff] px-4 text-sm outline-none focus:border-[#27187E]/35"
            placeholder="Computer Accessories"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">Slug</label>
          <input
            value={categoryForm.slug}
            onChange={(event) =>
              setCategoryForm((prev) => ({
                ...prev,
                slug: slugify(event.target.value),
              }))
            }
            className="h-12 w-full rounded-2xl border border-[#27187E]/10 bg-[#f7f7ff] px-4 text-sm outline-none focus:border-[#27187E]/35"
            placeholder="computer-accessories"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Description
          </label>
          <textarea
            value={categoryForm.description}
            onChange={(event) =>
              setCategoryForm((prev) => ({
                ...prev,
                description: event.target.value,
              }))
            }
            rows={4}
            className="w-full resize-none rounded-2xl border border-[#27187E]/10 bg-[#f7f7ff] px-4 py-3 text-sm outline-none focus:border-[#27187E]/35"
            placeholder="Category description..."
          />
        </div>

        <label className="flex items-center gap-3 rounded-2xl bg-[#f7f7ff] px-4 py-3 text-sm font-semibold">
          <input
            type="checkbox"
            checked={categoryForm.is_active}
            onChange={(event) =>
              setCategoryForm((prev) => ({
                ...prev,
                is_active: event.target.checked,
              }))
            }
          />
          Active category
        </label>
      </div>

      <button
        type="submit"
        disabled={savingCategory}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#27187E] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1f1169] disabled:opacity-60"
      >
        {editingCategoryId ? (
          <Save className="size-4" />
        ) : (
          <Plus className="size-4" />
        )}
        {savingCategory
          ? "Saving..."
          : editingCategoryId
            ? "Update category"
            : "Create category"}
      </button>
    </form>
  );
}