import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import qr from "@/assets/qr.png";
import {
  createOrder,
  getActiveProductCategories,
  getActiveProducts,
  type PaymentMethod,
  type Product,
  type ProductCategory,
} from "@/lib/shop";

type CartItem = Product & {
  quantity: number;
};

const DELIVERY_CHARGE = 100;
const ALL_PRODUCTS = "all";

function getCategoryName(product: Product) {
  return product.product_categories?.name || "Uncategorized";
}

function getProductPrice(product: Product) {
  return Number(product.price || 0);
}

function getProductOldPrice(product: Product) {
  return product.old_price ? Number(product.old_price) : null;
}

function ProductImage({ product }: { product: Product }) {
  const [failed, setFailed] = useState(false);

  if (!product.image_url || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#f7f7ff] p-8 text-center">
        <div>
          <Package className="mx-auto size-10 text-[#27187E]" />
          <p className="mt-4 text-sm font-bold text-[#27187E]">
            {product.name}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={product.image_url}
      alt={product.name}
      width={900}
      height={700}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function Shop() {
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const [activeCategory, setActiveCategory] = useState(ALL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("cash_on_delivery");

  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  async function loadShopData() {
    setLoading(true);

    try {
      const [categoryData, productData] = await Promise.all([
        getActiveProductCategories(),
        getActiveProducts(),
      ]);

      setCategories(categoryData);
      setProducts(productData);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load shop products"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadShopData();
  }, []);

  useEffect(() => {
    const openCart = () => setCartOpen(true);

    window.addEventListener("open-shop-cart", openCart);

    return () => {
      window.removeEventListener("open-shop-cart", openCart);
    };
  }, []);

  const categoryOptions = useMemo(
    () => [
      {
        id: ALL_PRODUCTS,
        name: "All products",
      },
      ...categories.map((category) => ({
        id: category.id,
        name: category.name,
      })),
    ],
    [categories]
  );

  const activeCategoryName =
    categoryOptions.find((category) => category.id === activeCategory)?.name ||
    "All products";

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== ALL_PRODUCTS) {
      result = result.filter(
        (product) => product.category_id === activeCategory
      );
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();

      result = result.filter((product) => {
        const categoryName = getCategoryName(product).toLowerCase();

        return (
          product.name.toLowerCase().includes(query) ||
          categoryName.includes(query) ||
          product.description?.toLowerCase().includes(query)
        );
      });
    }

    if (sortBy === "low-high") {
      result.sort((a, b) => getProductPrice(a) - getProductPrice(b));
    }

    if (sortBy === "high-low") {
      result.sort((a, b) => getProductPrice(b) - getProductPrice(a));
    }

    if (sortBy === "stock") {
      result.sort((a, b) => Number(b.stock) - Number(a.stock));
    }

    if (sortBy === "newest") {
      result.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }

    return result;
  }, [activeCategory, products, searchQuery, sortBy]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const subtotal = cart.reduce(
    (total, item) => total + getProductPrice(item) * item.quantity,
    0
  );

  const deliveryCharge = cart.length > 0 ? DELIVERY_CHARGE : 0;
  const total = subtotal + deliveryCharge;

  function addToCart(product: Product) {
    if (product.stock <= 0) {
      toast.error("This product is out of stock");
      return;
    }

    setCart((items) => {
      const existingItem = items.find((item) => item.id === product.id);

      if (existingItem) {
        if (existingItem.quantity >= product.stock) {
          toast.error("No more stock available for this product");
          return items;
        }

        return items.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: Math.min(item.quantity + 1, item.stock),
              }
            : item
        );
      }

      return [
        ...items,
        {
          ...product,
          quantity: 1,
        },
      ];
    });

    setCartOpen(true);
  }

  function increaseQuantity(id: string) {
    setCart((items) =>
      items.map((item) => {
        if (item.id !== id) return item;

        if (item.quantity >= item.stock) {
          toast.error("No more stock available for this product");
          return item;
        }

        return {
          ...item,
          quantity: item.quantity + 1,
        };
      })
    );
  }

  function decreaseQuantity(id: string) {
    setCart((items) =>
      items
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(id: string) {
    setCart((items) => items.filter((item) => item.id !== id));
  }

  async function handlePlaceOrder() {
    if (cart.length === 0) {
      toast.error("Cart is empty");
      return;
    }

    setPlacingOrder(true);

    try {
      await createOrder({
        customer_name: "Shop customer",
        customer_email: null,
        customer_phone: null,
        delivery_address: null,
        payment_method: paymentMethod,
        subtotal,
        delivery_charge: deliveryCharge,
        total,
        items: cart.map((item) => {
          const price = getProductPrice(item);

          return {
            product_id: item.id,
            product_name: item.name,
            quantity: item.quantity,
            price,
            total: price * item.quantity,
          };
        }),
      });

      toast.success("Order placed successfully. Stock has been updated.");

      setCart([]);
      setCartOpen(false);
      await loadShopData();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Order failed");
      await loadShopData();
    } finally {
      setPlacingOrder(false);
    }
  }

  return (
    <section id="shop" className="w-full bg-[#f7f7ff] text-[#17151f]">
      <div className="border-b border-[#27187E]/10 bg-white px-5 py-8 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#27187E]/70">
              SkillSewa Shop
            </p>

            <h1 className="mt-3 max-w-4xl text-[clamp(2rem,4vw,4rem)] font-black leading-[1] tracking-[-0.055em]">
              Computer accessories and office tech products.
            </h1>
          </div>

          <p className="max-w-xl text-sm leading-7 text-[#625d6f] sm:text-base">
            Products shown here are managed directly from the SkillSewa admin
            dashboard.
          </p>
        </div>
      </div>

      <div className="border-b border-[#27187E]/10 bg-[#27187E] px-5 py-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto] lg:items-center">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#27187E]/60" />

            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products, accessories, cables..."
              className="h-12 w-full rounded-md border-0 bg-white pl-11 pr-4 text-sm text-[#17151f] outline-none"
            />
          </div>

          <select
            value={activeCategory}
            onChange={(event) => setActiveCategory(event.target.value)}
            className="h-12 rounded-md border-0 bg-white px-4 text-sm font-medium text-[#4f4a5d] outline-none"
          >
            {categoryOptions.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="h-12 rounded-md border-0 bg-white px-4 text-sm font-medium text-[#4f4a5d] outline-none"
          >
            <option value="featured">Sort by: Featured</option>
            <option value="newest">Sort by: Newest</option>
            <option value="stock">Sort by: Stock</option>
            <option value="low-high">Price: Low to high</option>
            <option value="high-low">Price: High to low</option>
          </select>
        </div>
      </div>

      <div className="grid w-full gap-0 lg:grid-cols-[280px_1fr]">
        <aside className="hidden border-r border-[#27187E]/10 bg-white p-5 lg:block">
          <div className="sticky top-24">
            <h2 className="text-base font-black tracking-[-0.03em]">
              Department
            </h2>

            <div className="mt-4 space-y-1">
              {categoryOptions.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`block w-full rounded-md px-3 py-2 text-left text-sm transition ${
                    activeCategory === category.id
                      ? "bg-[#27187E] font-semibold text-white"
                      : "text-[#4f4a5d] hover:bg-[#f7f7ff] hover:text-[#27187E]"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <main className="min-w-0 px-5 py-6 sm:px-6 lg:px-8 xl:px-10">
          <div className="mb-5 flex flex-col gap-3 border-b border-[#27187E]/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-black tracking-[-0.035em]">
                {activeCategoryName}
              </h2>

              <p className="mt-1 text-sm text-[#625d6f]">
                {loading
                  ? "Loading products..."
                  : `Showing ${filteredProducts.length} results`}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:hidden">
              {categoryOptions.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-3 py-2 text-xs font-semibold ${
                    activeCategory === category.id
                      ? "bg-[#27187E] text-white"
                      : "bg-white text-[#625d6f]"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="rounded-lg border border-[#27187E]/10 bg-white p-10 text-center">
              <ShoppingBag className="mx-auto size-10 text-[#27187E]" />
              <p className="mt-4 text-xl font-black">
                Loading shop products...
              </p>
            </div>
          ) : (
            <div className="grid gap-px overflow-hidden rounded-lg border border-[#27187E]/10 bg-[#27187E]/10 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {filteredProducts.map((product) => {
                const price = getProductPrice(product);
                const oldPrice = getProductOldPrice(product);
                const outOfStock = product.stock <= 0;

                return (
                  <article
                    key={product.id}
                    className="group flex min-h-full flex-col bg-white"
                  >
                    <div className="relative h-64 bg-[#f7f7ff] p-5">
                      <ProductImage product={product} />

                      {product.badge && (
                        <span className="absolute left-4 top-4 rounded bg-[#27187E] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                          {product.badge}
                        </span>
                      )}

                      {outOfStock && (
                        <span className="absolute right-4 top-4 rounded bg-[#17151f] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                          Out of stock
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#27187E]/60">
                        {getCategoryName(product)}
                      </p>

                      <h3 className="mt-3 min-h-[52px] text-base font-bold leading-6 text-[#17151f] hover:text-[#27187E]">
                        {product.name}
                      </h3>

                      <p className="mt-3 min-h-[48px] text-sm leading-6 text-[#625d6f]">
                        {product.description || "No description available."}
                      </p>

                      <div className="mt-4">
                        <div className="flex items-end gap-2">
                          <span className="text-sm font-semibold text-[#625d6f]">
                            Rs.
                          </span>

                          <span className="text-3xl font-black tracking-[-0.04em] text-[#17151f]">
                            {price.toLocaleString()}
                          </span>
                        </div>

                        {oldPrice && (
                          <p className="mt-1 text-sm text-[#625d6f]">
                            M.R.P:{" "}
                            <span className="line-through">
                              Rs. {oldPrice.toLocaleString()}
                            </span>
                          </p>
                        )}
                      </div>

                      <div className="mt-4 flex items-center gap-2 text-sm">
                        {outOfStock ? (
                          <>
                            <X className="size-4 text-[#17151f]" />
                            <span className="font-semibold text-[#17151f]">
                              Out of stock
                            </span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="size-4 text-[#27187E]" />
                            <span className="font-semibold text-[#27187E]">
                              In stock
                            </span>
                            <span className="text-[#625d6f]">
                              ({product.stock} left)
                            </span>
                          </>
                        )}
                      </div>

                      <p className="mt-2 text-sm text-[#625d6f]">
                        Delivery available after confirmation.
                      </p>

                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        disabled={outOfStock}
                        className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition ${
                          outOfStock
                            ? "cursor-not-allowed bg-gray-200 text-gray-500"
                            : "bg-[#ffd814] text-[#17151f] hover:bg-[#f7ca00]"
                        }`}
                      >
                        {outOfStock ? "Out of stock" : "Add to cart"}
                        {!outOfStock && <ArrowRight className="size-4" />}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {!loading && filteredProducts.length === 0 && (
            <div className="rounded-lg border border-[#27187E]/10 bg-white p-10 text-center">
              <ShoppingBag className="mx-auto size-10 text-[#27187E]" />
              <p className="mt-4 text-xl font-black">No products found.</p>
              <p className="mt-2 text-sm text-[#625d6f]">
                Try another search or category.
              </p>
            </div>
          )}
        </main>
      </div>

      <div
        className={`fixed inset-0 z-[80] transition ${
          cartOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          onClick={() => setCartOpen(false)}
          className={`absolute inset-0 bg-black/40 transition ${
            cartOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-[-20px_0_80px_rgba(0,0,0,0.18)] transition duration-300 ${
            cartOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#27187E]/10 p-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#27187E]/65">
                Your cart
              </p>

              <h2 className="mt-1 text-2xl font-black tracking-[-0.04em]">
                {cartCount} item{cartCount === 1 ? "" : "s"}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(false)}
              className="flex size-10 items-center justify-center rounded-full border border-[#27187E]/10 text-[#27187E]"
              aria-label="Close cart"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {cart.length === 0 ? (
              <div className="rounded-[24px] bg-[#f7f7ff] p-6 text-center">
                <ShoppingBag className="mx-auto size-10 text-[#27187E]" />
                <p className="mt-4 font-bold">Your cart is empty.</p>
                <p className="mt-2 text-sm leading-6 text-[#625d6f]">
                  Add accessories from the shop to continue.
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {cart.map((item) => {
                  const itemPrice = getProductPrice(item);

                  return (
                    <div
                      key={item.id}
                      className="grid grid-cols-[84px_1fr] gap-4 rounded-[22px] border border-[#27187E]/10 p-3"
                    >
                      <div className="h-24 overflow-hidden rounded-2xl bg-[#f7f7ff]">
                        <ProductImage product={item} />
                      </div>

                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-bold leading-5">{item.name}</p>
                            <p className="mt-1 text-sm text-[#625d6f]">
                              Rs. {itemPrice.toLocaleString()}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-[#625d6f] transition hover:text-red-500"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-[#27187E]/10">
                            <button
                              type="button"
                              onClick={() => decreaseQuantity(item.id)}
                              className="flex size-8 items-center justify-center text-[#27187E]"
                            >
                              <Minus className="size-4" />
                            </button>

                            <span className="min-w-8 text-center text-sm font-bold">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() => increaseQuantity(item.id)}
                              className="flex size-8 items-center justify-center text-[#27187E]"
                            >
                              <Plus className="size-4" />
                            </button>
                          </div>

                          <p className="text-sm font-black text-[#27187E]">
                            Rs. {(itemPrice * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="border-t border-[#27187E]/10 p-5">
            <div className="rounded-[24px] bg-[#f7f7ff] p-5">
              <div className="flex items-center justify-between text-sm text-[#625d6f]">
                <span>Subtotal</span>
                <span className="font-bold text-[#17151f]">
                  Rs. {subtotal.toLocaleString()}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between text-sm text-[#625d6f]">
                <span>Delivery charge</span>
                <span className="font-bold text-[#17151f]">
                  Rs. {deliveryCharge.toLocaleString()}
                </span>
              </div>

              <div className="mt-4 border-t border-[#27187E]/10 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#17151f]">
                    Total
                  </span>
                  <span className="text-xl font-black tracking-[-0.04em] text-[#27187E]">
                    Rs. {total.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="mt-5 border-t border-[#27187E]/10 pt-5">
                <p className="text-sm font-bold text-[#17151f]">
                  Choose payment method
                </p>

                <div className="mt-3 grid gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cash_on_delivery")}
                    className={`rounded-2xl border p-4 text-left transition ${
                      paymentMethod === "cash_on_delivery"
                        ? "border-[#27187E] bg-white shadow-[0_12px_35px_rgba(39,24,126,0.08)]"
                        : "border-[#27187E]/10 bg-white/70"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1 flex size-5 items-center justify-center rounded-full border ${
                          paymentMethod === "cash_on_delivery"
                            ? "border-[#27187E] bg-[#27187E]"
                            : "border-[#27187E]/25"
                        }`}
                      >
                        {paymentMethod === "cash_on_delivery" && (
                          <span className="size-2 rounded-full bg-white" />
                        )}
                      </span>

                      <div>
                        <p className="text-sm font-bold text-[#17151f]">
                          Cash on delivery
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#625d6f]">
                          Pay after your order is confirmed and delivered.
                        </p>
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("esewa_qr")}
                    className={`rounded-2xl border p-4 text-left transition ${
                      paymentMethod === "esewa_qr"
                        ? "border-[#27187E] bg-white shadow-[0_12px_35px_rgba(39,24,126,0.08)]"
                        : "border-[#27187E]/10 bg-white/70"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1 flex size-5 items-center justify-center rounded-full border ${
                          paymentMethod === "esewa_qr"
                            ? "border-[#27187E] bg-[#27187E]"
                            : "border-[#27187E]/25"
                        }`}
                      >
                        {paymentMethod === "esewa_qr" && (
                          <span className="size-2 rounded-full bg-white" />
                        )}
                      </span>

                      <div>
                        <p className="text-sm font-bold text-[#17151f]">
                          eSewa QR payment
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#625d6f]">
                          Scan the QR and complete payment before confirmation.
                        </p>
                      </div>
                    </div>
                  </button>
                </div>

                {paymentMethod === "esewa_qr" && (
                  <div className="mt-4 rounded-2xl border border-[#27187E]/10 bg-white p-4 text-center">
                    <p className="text-sm font-bold text-[#17151f]">
                      Scan eSewa QR
                    </p>

                    <img
                      src={qr}
                      alt="SkillSewa eSewa payment QR code"
                      className="mx-auto mt-3 h-44 w-44 rounded-2xl border border-[#27187E]/10 bg-white object-contain p-2"
                    />

                    <p className="mt-3 text-xs leading-5 text-[#625d6f]">
                      Pay Rs. {total.toLocaleString()} using this QR.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={cart.length === 0 || placingOrder}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#27187E] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#1f1169] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {placingOrder ? "Placing order..." : "Confirm order"}
              {!placingOrder && <ArrowRight className="size-4" />}
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}