import { supabase } from "@/integration/supabase/client";

export type ProductCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type Product = {
  id: string;
  category_id: string | null;
  name: string;
  description: string | null;
  price: number;
  old_price: number | null;
  stock: number;
  image_url: string | null;
  badge: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  product_categories?: ProductCategory | null;
};

export type ProductFormData = {
  category_id: string;
  name: string;
  description: string;
  price: number;
  old_price?: number | null;
  stock: number;
  image_url: string;
  badge: string;
  is_active: boolean;
};

export type CategoryFormData = {
  name: string;
  slug: string;
  description: string;
  is_active: boolean;
};

export type PaymentMethod = "cash_on_delivery" | "esewa_qr";

export type OrderStatus = "pending" | "confirmed" | "completed" | "cancelled";

export type Order = {
  id: string;
  customer_name: string;
  customer_email: string | null;
  customer_phone: string | null;
  delivery_address: string | null;
  payment_method: PaymentMethod;
  status: OrderStatus;
  subtotal: number;
  delivery_charge: number;
  total: number;
  created_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  price: number;
  total: number;
  created_at: string;
};

export type OrderWithItems = Order & {
  order_items?: OrderItem[];
};

export type CreateOrderData = {
  customer_name: string;
  customer_email?: string | null;
  customer_phone?: string | null;
  delivery_address?: string | null;
  payment_method: PaymentMethod;
  subtotal: number;
  delivery_charge: number;
  total: number;
  items: {
    product_id: string;
    product_name: string;
    quantity: number;
    price: number;
    total: number;
  }[];
};

function normalizeNumber(value: number | null | undefined) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return null;
  }

  return Number(value);
}

function normalizeText(value: string | null | undefined) {
  const cleanValue = value?.trim();

  return cleanValue ? cleanValue : null;
}

/* =========================
   Product Category CRUD
========================= */

export async function getProductCategories() {
  const { data, error } = await supabase
    .from("product_categories")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data as ProductCategory[];
}

export async function getActiveProductCategories() {
  const { data, error } = await supabase
    .from("product_categories")
    .select("*")
    .eq("is_active", true)
    .order("name", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data as ProductCategory[];
}

export async function createProductCategory(category: CategoryFormData) {
  const { data, error } = await supabase
    .from("product_categories")
    .insert({
      name: category.name.trim(),
      slug: category.slug.trim(),
      description: normalizeText(category.description),
      is_active: category.is_active,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as ProductCategory;
}

export async function updateProductCategory(
  id: string,
  category: CategoryFormData
) {
  const { data, error } = await supabase
    .from("product_categories")
    .update({
      name: category.name.trim(),
      slug: category.slug.trim(),
      description: normalizeText(category.description),
      is_active: category.is_active,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as ProductCategory;
}

export async function deleteProductCategory(id: string) {
  const { error } = await supabase
    .from("product_categories")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function toggleProductCategoryStatus(
  id: string,
  isActive: boolean
) {
  const { data, error } = await supabase
    .from("product_categories")
    .update({
      is_active: isActive,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as ProductCategory;
}

/* =========================
   Product CRUD
========================= */

export async function getProducts() {
  const { data, error } = await supabase
    .from("products")
    .select(
      `
      *,
      product_categories (
        id,
        name,
        slug,
        description,
        is_active,
        created_at,
        updated_at
      )
    `
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data as Product[];
}

export async function getActiveProducts() {
  const { data, error } = await supabase
    .from("products")
    .select(
      `
      *,
      product_categories (
        id,
        name,
        slug,
        description,
        is_active,
        created_at,
        updated_at
      )
    `
    )
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data as Product[];
}

export async function getProductById(id: string) {
  const { data, error } = await supabase
    .from("products")
    .select(
      `
      *,
      product_categories (
        id,
        name,
        slug,
        description,
        is_active,
        created_at,
        updated_at
      )
    `
    )
    .eq("id", id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Product;
}

export async function createProduct(product: ProductFormData) {
  const { data, error } = await supabase
    .from("products")
    .insert({
      category_id: product.category_id || null,
      name: product.name.trim(),
      description: normalizeText(product.description),
      price: Number(product.price),
      old_price: normalizeNumber(product.old_price),
      stock: Number(product.stock),
      image_url: normalizeText(product.image_url),
      badge: normalizeText(product.badge),
      is_active: product.is_active,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Product;
}

export async function updateProduct(id: string, product: ProductFormData) {
  const { data, error } = await supabase
    .from("products")
    .update({
      category_id: product.category_id || null,
      name: product.name.trim(),
      description: normalizeText(product.description),
      price: Number(product.price),
      old_price: normalizeNumber(product.old_price),
      stock: Number(product.stock),
      image_url: normalizeText(product.image_url),
      badge: normalizeText(product.badge),
      is_active: product.is_active,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Product;
}

export async function deleteProduct(id: string) {
  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function toggleProductStatus(id: string, isActive: boolean) {
  const { data, error } = await supabase
    .from("products")
    .update({
      is_active: isActive,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Product;
}

/* =========================
   Product Image Upload
========================= */

export async function uploadProductImage(file: File) {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];

  if (!allowedTypes.includes(file.type)) {
    throw new Error("Only JPG, PNG, and WebP images are allowed.");
  }

  if (file.size > 3 * 1024 * 1024) {
    throw new Error("Image size must be less than 3MB.");
  }

  const fileExt = file.name.split(".").pop()?.toLowerCase() || "png";
  const fileName = `${crypto.randomUUID()}.${fileExt}`;
  const filePath = `products/${fileName}`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage
    .from("product-images")
    .getPublicUrl(filePath);

  return data.publicUrl;
}

export async function deleteProductImage(publicUrl: string) {
  const marker = "/product-images/";

  if (!publicUrl.includes(marker)) {
    return;
  }

  const filePath = publicUrl.split(marker)[1];

  if (!filePath) {
    return;
  }

  const { error } = await supabase.storage
    .from("product-images")
    .remove([filePath]);

  if (error) {
    throw new Error(error.message);
  }
}

/* =========================
   Orders
========================= */

export async function createOrder(orderData: CreateOrderData) {
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      customer_name: orderData.customer_name.trim(),
      customer_email: normalizeText(orderData.customer_email),
      customer_phone: normalizeText(orderData.customer_phone),
      delivery_address: normalizeText(orderData.delivery_address),
      payment_method: orderData.payment_method,
      subtotal: Number(orderData.subtotal),
      delivery_charge: Number(orderData.delivery_charge),
      total: Number(orderData.total),
      status: "pending",
    })
    .select()
    .single();

  if (orderError) {
    throw new Error(orderError.message);
  }

  const orderItems = orderData.items.map((item) => ({
    order_id: order.id,
    product_id: item.product_id,
    product_name: item.product_name,
    quantity: Number(item.quantity),
    price: Number(item.price),
    total: Number(item.total),
  }));

  const { error: itemsError } = await supabase
    .from("order_items")
    .insert(orderItems);

  if (itemsError) {
    throw new Error(itemsError.message);
  }

  return order as Order;
}

export async function getOrders() {
  const { data, error } = await supabase
    .from("orders")
    .select(
      `
      *,
      order_items (
        id,
        order_id,
        product_id,
        product_name,
        quantity,
        price,
        total,
        created_at
      )
    `
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data as OrderWithItems[];
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const { data, error } = await supabase
    .from("orders")
    .update({
      status,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Order;
}