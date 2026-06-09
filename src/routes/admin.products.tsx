import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { FolderPlus, PackagePlus, X } from "lucide-react";
import { toast } from "sonner";
import {
  createProduct,
  createProductCategory,
  deleteProduct,
  deleteProductCategory,
  getProductCategories,
  getProducts,
  toggleProductStatus,
  updateProduct,
  updateProductCategory,
  type CategoryFormData,
  type Product,
  type ProductCategory,
  type ProductFormData,
} from "@/lib/shop";
import {
  emptyCategoryForm,
  emptyProductForm,
  slugify,
} from "@/components/admin/shop/adminShopConfig";
import { AdminShopHeader } from "@/components/admin/shop/AdminShopHeader";
import { AdminShopStats } from "@/components/admin/shop/AdminShopStats";
import { ProductForm } from "@/components/admin/shop/ProductForm";
import { CategoryForm } from "@/components/admin/shop/CategoryForm";
import { ProductsTable } from "@/components/admin/shop/ProductsTable";
import { CategoriesPanel } from "@/components/admin/shop/CategoriesPanel";

export const Route = createFileRoute("/admin/products")({
  component: AdminProductsPage,
});

function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<ProductCategory[]>([]);

  const [loading, setLoading] = useState(true);
  const [savingProduct, setSavingProduct] = useState(false);
  const [savingCategory, setSavingCategory] = useState(false);

  const [productModalOpen, setProductModalOpen] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);

  const [productForm, setProductForm] =
    useState<ProductFormData>(emptyProductForm);
  const [categoryForm, setCategoryForm] =
    useState<CategoryFormData>(emptyCategoryForm);

  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(
    null
  );

  const totalProducts = products.length;
  const activeProducts = products.filter((item) => item.is_active).length;
  const outOfStockProducts = products.filter((item) => item.stock <= 0).length;
  const totalStock = products.reduce((total, item) => total + item.stock, 0);

  const categoryOptions = useMemo(
    () => categories.filter((item) => item.is_active),
    [categories]
  );

  async function loadShopData() {
    setLoading(true);

    try {
      const [categoryData, productData] = await Promise.all([
        getProductCategories(),
        getProducts(),
      ]);

      setCategories(categoryData);
      setProducts(productData);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load shop data"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadShopData();
  }, []);

  function openProductModal() {
    setProductForm(emptyProductForm);
    setEditingProductId(null);
    setProductModalOpen(true);
  }

  function openCategoryModal() {
    setCategoryForm(emptyCategoryForm);
    setEditingCategoryId(null);
    setCategoryModalOpen(true);
  }

  function closeProductModal() {
    setProductForm(emptyProductForm);
    setEditingProductId(null);
    setProductModalOpen(false);
  }

  function closeCategoryModal() {
    setCategoryForm(emptyCategoryForm);
    setEditingCategoryId(null);
    setCategoryModalOpen(false);
  }

  function handleEditProduct(product: Product) {
    setEditingProductId(product.id);

    setProductForm({
      category_id: product.category_id || "",
      name: product.name,
      description: product.description || "",
      price: Number(product.price),
      old_price: product.old_price ? Number(product.old_price) : null,
      stock: Number(product.stock),
      image_url: product.image_url || "",
      badge: product.badge || "",
      is_active: product.is_active,
    });

    setProductModalOpen(true);
  }

  function handleEditCategory(category: ProductCategory) {
    setEditingCategoryId(category.id);

    setCategoryForm({
      name: category.name,
      slug: category.slug,
      description: category.description || "",
      is_active: category.is_active,
    });

    setCategoryModalOpen(true);
  }

  async function handleProductSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSavingProduct(true);

    try {
      if (!productForm.name.trim()) {
        throw new Error("Product name is required");
      }

      if (!productForm.category_id) {
        throw new Error("Product category is required");
      }

      if (productForm.price < 0) {
        throw new Error("Price cannot be negative");
      }

      if (productForm.stock < 0) {
        throw new Error("Stock cannot be negative");
      }

      if (editingProductId) {
        await updateProduct(editingProductId, productForm);
        toast.success("Product updated successfully");
      } else {
        await createProduct(productForm);
        toast.success("Product created successfully");
      }

      closeProductModal();
      await loadShopData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Product save failed");
    } finally {
      setSavingProduct(false);
    }
  }

  async function handleCategorySubmit(event: React.FormEvent) {
    event.preventDefault();
    setSavingCategory(true);

    try {
      if (!categoryForm.name.trim()) {
        throw new Error("Category name is required");
      }

      const payload: CategoryFormData = {
        ...categoryForm,
        slug: categoryForm.slug.trim() || slugify(categoryForm.name),
      };

      if (editingCategoryId) {
        await updateProductCategory(editingCategoryId, payload);
        toast.success("Category updated successfully");
      } else {
        await createProductCategory(payload);
        toast.success("Category created successfully");
      }

      closeCategoryModal();
      await loadShopData();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Category save failed"
      );
    } finally {
      setSavingCategory(false);
    }
  }

  async function handleDeleteProduct(id: string) {
    const confirmed = window.confirm(
      "Delete this product? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      await deleteProduct(id);
      toast.success("Product deleted successfully");
      await loadShopData();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Product delete failed"
      );
    }
  }

  async function handleDeleteCategory(id: string) {
    const confirmed = window.confirm(
      "Delete this category? Products using this category will lose their category."
    );

    if (!confirmed) return;

    try {
      await deleteProductCategory(id);
      toast.success("Category deleted successfully");
      await loadShopData();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Category delete failed"
      );
    }
  }

  async function handleToggleProduct(product: Product) {
    try {
      await toggleProductStatus(product.id, !product.is_active);
      toast.success(
        product.is_active ? "Product deactivated" : "Product activated"
      );
      await loadShopData();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Status update failed"
      );
    }
  }

  return (
    <div className="-m-6 min-h-screen bg-[#f7f7ff] p-5 sm:-m-8 sm:p-6 lg:-m-10 lg:p-8">
      <div className="mx-auto max-w-[1800px] space-y-7">
        <AdminShopHeader
          onRefresh={loadShopData}
          onAddProduct={openProductModal}
          onAddCategory={openCategoryModal}
        />

        <AdminShopStats
          totalProducts={totalProducts}
          activeProducts={activeProducts}
          outOfStockProducts={outOfStockProducts}
          totalStock={totalStock}
        />

        <div className="grid gap-6 xl:grid-cols-[0.66fr_0.34fr] xl:items-start">
          <ProductsTable
            products={products}
            loading={loading}
            onEdit={handleEditProduct}
            onDelete={handleDeleteProduct}
            onToggle={handleToggleProduct}
          />

          <CategoriesPanel
            categories={categories}
            loading={loading}
            onEdit={handleEditCategory}
            onDelete={handleDeleteCategory}
          />
        </div>
      </div>

      {productModalOpen && (
        <AdminModal
          title={editingProductId ? "Update product" : "Create product"}
          subtitle="Manage product image, category, price, stock, and frontend visibility."
          icon="product"
          onClose={closeProductModal}
          size="large"
        >
          <ProductForm
            productForm={productForm}
            setProductForm={setProductForm}
            categoryOptions={categoryOptions}
            editingProductId={editingProductId}
            savingProduct={savingProduct}
            onSubmit={handleProductSubmit}
            onReset={closeProductModal}
          />
        </AdminModal>
      )}

      {categoryModalOpen && (
        <AdminModal
          title={editingCategoryId ? "Update category" : "Create category"}
          subtitle="Manage category name, slug, description, and active status."
          icon="category"
          onClose={closeCategoryModal}
          size="medium"
        >
          <CategoryForm
            categoryForm={categoryForm}
            setCategoryForm={setCategoryForm}
            editingCategoryId={editingCategoryId}
            savingCategory={savingCategory}
            onSubmit={handleCategorySubmit}
            onReset={closeCategoryModal}
          />
        </AdminModal>
      )}
    </div>
  );
}

type AdminModalProps = {
  title: string;
  subtitle: string;
  icon: "product" | "category";
  size: "medium" | "large";
  onClose: () => void;
  children: React.ReactNode;
};

function AdminModal({
  title,
  subtitle,
  icon,
  size,
  onClose,
  children,
}: AdminModalProps) {
  const Icon = icon === "product" ? PackagePlus : FolderPlus;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-[#17151f]/55 px-4 py-6 backdrop-blur-sm sm:px-6 lg:py-10">
      <div
        className={`w-full ${
          size === "large" ? "max-w-6xl" : "max-w-3xl"
        } overflow-hidden rounded-[34px] border border-white/30 bg-white shadow-[0_35px_120px_rgba(0,0,0,0.28)]`}
      >
        <div className="flex items-start justify-between gap-5 border-b border-[#27187E]/10 bg-[#27187E] p-5 text-white sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/12">
              <Icon className="size-6" />
            </div>

            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-white/55">
                Shop backend
              </p>

              <h2 className="mt-2 text-2xl font-black tracking-[-0.045em]">
                {title}
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">
                {subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#27187E] transition hover:bg-[#f7f7ff]"
            aria-label="Close modal"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="max-h-[calc(100vh-190px)] overflow-y-auto bg-[#f7f7ff] p-4 sm:p-5">
          {children}
        </div>
      </div>
    </div>
  );
}