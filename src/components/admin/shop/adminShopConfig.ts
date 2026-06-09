import type { CategoryFormData, ProductFormData } from "@/lib/shop";

export const emptyProductForm: ProductFormData = {
  category_id: "",
  name: "",
  description: "",
  price: 0,
  old_price: null,
  stock: 0,
  image_url: "",
  badge: "",
  is_active: true,
};

export const emptyCategoryForm: CategoryFormData = {
  name: "",
  slug: "",
  description: "",
  is_active: true,
};

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}