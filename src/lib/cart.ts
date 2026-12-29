import type { Product } from "@/lib/products";

export type CartEntry = { productId: string; size: string; quantity: number };
export type CartItem = CartEntry & { name: string; price: number };

export function getCartItems(entries: CartEntry[], products: Product[]): CartItem[] {
  return entries.flatMap((entry) => {
    const product = products.find((candidate) => candidate.id === entry.productId);
    if (!product || !Number.isSafeInteger(entry.quantity) || entry.quantity < 1 || entry.quantity > 999) return [];
    const price = product.sizes?.length
      ? product.sizes.find((variant) => variant.size === entry.size)?.price
      : entry.size === "" ? product.price : undefined;
    if (price == null || price.trim() === "" || !Number.isFinite(Number(price)) || Number(price) < 0) return [];
    return [{ ...entry, name: product.name, price: Number(price) }];
  });
}

export function formatPrice(price: number): string {
  return price.toLocaleString("en-LK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function getWhatsAppOrderUrl(items: CartItem[]): string {
  const lines = items.map((item, index) => `${index + 1}. ${item.name}${item.size ? ` (${item.size})` : ""} - ${item.quantity} x LKR ${formatPrice(item.price)} = LKR ${formatPrice(item.price * item.quantity)}`);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const message = ["Hello, I would like to order:", "", ...lines, "", `Estimated subtotal: LKR ${formatPrice(total)}`, "Please confirm availability, delivery and final price."].join("\n");
  return `https://wa.me/94769767629?text=${encodeURIComponent(message)}`;
}