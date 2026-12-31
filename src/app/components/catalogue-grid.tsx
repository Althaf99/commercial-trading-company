"use client";

// import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowLeft, ArrowRight, MessageCircle, Minus, PackageCheck, Plus, Search, ShoppingBag, Trash2, X } from "lucide-react";
import type { Product } from "@/lib/products";
import { formatPrice, getCartItems, getWhatsAppOrderUrl, type CartEntry } from "@/lib/cart";

const PAGE_SIZE = 8;
const CART_KEY = "ctc-cart-v1";
const CART_EVENT = "ctc-cart-change";
let memoryCart = "[]";
let storageUnavailable = false;

function readCart() {
  if (storageUnavailable) return memoryCart;
  try { return localStorage.getItem(CART_KEY) ?? "[]"; } catch { storageUnavailable = true; return memoryCart; }
}

function subscribeCart(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_EVENT, callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener(CART_EVENT, callback); };
}

function saveCart(entries: CartEntry[]) {
  memoryCart = JSON.stringify(entries);
  try { localStorage.setItem(CART_KEY, memoryCart); } catch { storageUnavailable = true; }
  window.dispatchEvent(new Event(CART_EVENT));
}

function parseCart(value: string): CartEntry[] {
  try {
    const entries: unknown = JSON.parse(value);
    return Array.isArray(entries) ? entries.filter((entry): entry is CartEntry => entry !== null && typeof entry === "object" && typeof entry.productId === "string" && typeof entry.size === "string" && Number.isSafeInteger(entry.quantity)) : [];
  } catch { return []; }
}

function containDialogFocus(event: KeyboardEvent, dialog: HTMLElement | null) {
  if (event.key !== "Tab" || !dialog) return;
  const controls = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), select:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'));
  if (!controls.length) return;
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
    event.preventDefault();
    first.focus();
  }
}

export default function CatalogueGrid({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("All Categories");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const increaseQuantityRef = useRef<HTMLButtonElement>(null);
  const productDialogRef = useRef<HTMLElement>(null);
  const cartCloseRef = useRef<HTMLButtonElement>(null);
  const cartDialogRef = useRef<HTMLElement>(null);
  const cartButtonRef = useRef<HTMLButtonElement>(null);
  const lastCardRef = useRef<HTMLElement | null>(null);
  const cartSnapshot = useSyncExternalStore(subscribeCart, readCart, () => "[]");
  const cartItems = getCartItems(parseCart(cartSnapshot), products);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const term = query.trim().toLocaleLowerCase();
  const categories = ["All Categories", ...Array.from(new Set(products.map((product) => product.category).filter((value) => value?.trim()))).sort((a, b) => a.localeCompare(b))];
  const matchingProducts = products.filter((product) => {
    const matchesCategory = category === "All Categories" || product.category === category;
    const matchesSearch = [product.name, product.category, product.description, product.specifications].some((value) => value?.toLocaleLowerCase().includes(term));
    return matchesCategory && matchesSearch;
  });
  const pageCount = Math.max(1, Math.ceil(matchingProducts.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visibleProducts = matchingProducts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  useEffect(() => {
    if (!selectedProduct) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") closeModal();
      else containDialogFocus(event, productDialogRef.current);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      lastCardRef.current?.focus();
    };
  }, [selectedProduct]);

  useEffect(() => {
    if (!cartOpen) return;
    const previousOverflow = document.body.style.overflow;
    const cartButton = cartButtonRef.current;
    document.body.style.overflow = "hidden";
    cartCloseRef.current?.focus();
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setCartOpen(false);
      else containDialogFocus(event, cartDialogRef.current);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      cartButton?.focus();
    };
  }, [cartOpen]);

  function openModal(product: Product, card: HTMLElement) {
    lastCardRef.current = card;
    setSelectedSize(product.sizes?.[0]?.size ?? "");
    setQuantity(1);
    setAddedMessage("");
    setSelectedProduct(product);
  }

  function closeModal() {
    setSelectedProduct(null);
  }

  function updateQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  function updateCategory(value: string) {
    setCategory(value);
    setPage(1);
  }

  function addToCart() {
    if (!selectedProduct || quantity < 1) return;
    const entries = cartItems.map(({ productId, size, quantity: itemQuantity }) => ({ productId, size, quantity: itemQuantity }));
    const existing = entries.find((entry) => entry.productId === selectedProduct.id && entry.size === selectedSize);
    if (existing) existing.quantity = Math.min(999, existing.quantity + quantity);
    else entries.push({ productId: selectedProduct.id, size: selectedSize, quantity });
    saveCart(entries);
    setAddedMessage(`${selectedSize ? `${selectedSize} added` : "Added"} to cart.`);
    setQuantity(0);
    increaseQuantityRef.current?.focus();
  }

  function updateCartItem(productId: string, size: string, nextQuantity: number) {
    saveCart(cartItems.flatMap((item) => item.productId === productId && item.size === size
      ? nextQuantity > 0 ? [{ productId, size, quantity: Math.min(999, nextQuantity) }] : []
      : [{ productId: item.productId, size: item.size, quantity: item.quantity }]));
  }

  return (
    <div className="catalogue-browser">
      <button ref={cartButtonRef} className="cart-trigger" type="button" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${cartCount} items`} aria-haspopup="dialog"><ShoppingBag size={20} aria-hidden="true" /><span>Cart</span><strong aria-hidden="true">{cartCount}</strong></button>
      <span className="visually-hidden" aria-live="polite">{cartCount} {cartCount === 1 ? "item" : "items"} in cart</span>
      <div className="catalogue-toolbar">
        <p className="results-count" aria-live="polite">{matchingProducts.length} {matchingProducts.length === 1 ? "product" : "products"}</p>
        <div className="search-box">
          <Search size={19} aria-hidden="true" />
          <label className="visually-hidden" htmlFor="product-search">Search products</label>
          <input id="product-search" type="search" value={query} onChange={(event) => updateQuery(event.target.value)} placeholder="Search products" />
          {query && <button className="clear-search" type="button" onClick={() => updateQuery("")} aria-label="Clear search" title="Clear search"><X size={17} /></button>}
        </div>
      </div>
      <div className="category-filter" aria-label="Filter products by category">
        <button type="button" className={category === "All Categories" ? "category-filter-button active" : "category-filter-button"} onClick={() => updateCategory("All Categories")}>All Categories</button>
        {categories.slice(1).map((filterCategory) => <button type="button" key={filterCategory} className={category === filterCategory ? "category-filter-button active" : "category-filter-button"} onClick={() => updateCategory(filterCategory)}>{filterCategory}</button>)}
      </div>
      {visibleProducts.length ? (
        <div className="product-grid catalogue-product-grid" key={`${currentPage}-${term}`}>
          {visibleProducts.map((product, index) => (
            <article className="product-card catalogue-card" key={`${product.id}-${index}`} onClick={(event) => openModal(product, event.currentTarget)}>
              {/* Product photos will be re-enabled once the correct images are ready.
              <div className="product-image"><Image src={product.image} alt={product.name} width={600} height={600} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 240px" quality={82} loading={index < 4 ? "eager" : "lazy"} decoding="async" /></div>
              */}
              <div className="product-info">
                <h2>{product.name}</h2>
                {product.description && <p className="product-description">{product.description}</p>}
                {product.specifications && <p className="specifications"><strong>Specifications:</strong> {product.specifications}</p>}
                {(!product.sizes || product.sizes.length === 0) && product.price && <p className="product-price">LKR {product.price} /-</p>}
                {product.sizes?.length === 1 && <p className="product-price">LKR {product.sizes[0].price} /-</p>}
                <button className="product-details-link" type="button" onClick={(event) => { event.stopPropagation(); openModal(product, event.currentTarget.closest('.catalogue-card') as HTMLElement); }} aria-haspopup="dialog">View details <ArrowRight size={16} aria-hidden="true" /></button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalogue-empty"><PackageCheck size={30} strokeWidth={1.4} /><h2>{products.length ? "No products found" : "This collection is being prepared"}</h2><p>{products.length ? "Try a different search term." : "Please check back soon or get in touch with our team."}</p></div>
      )}
      {selectedProduct && <div className="product-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
        <section ref={productDialogRef} className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
          <button ref={closeButtonRef} className="modal-close" type="button" onClick={closeModal} aria-label="Close product details"><X size={20} /></button>
          <div className="modal-layout">
            {/* Product photos will be re-enabled once the correct images are ready.
            <div className="modal-image"><Image src={selectedProduct.image} alt={selectedProduct.name} width={900} height={900} sizes="(max-width: 760px) 90vw, 420px" quality={82} loading="lazy" decoding="async" /></div>
            */}
            <div className="modal-details">
              <p className="modal-kicker">Commercial Trading</p>
              <h2 id="product-modal-title">{selectedProduct.name}</h2>
              {selectedProduct.description && <p className="modal-description">{selectedProduct.description}</p>}
              {selectedProduct.specifications && <div className="modal-specifications"><h3>Specifications</h3><p>{selectedProduct.specifications}</p></div>}
              {selectedProduct.sizes && selectedProduct.sizes.length > 0 && <div className="modal-sizes"><label htmlFor="product-size">Size &amp; price</label><select id="product-size" value={selectedSize} onChange={(event) => setSelectedSize(event.target.value)}>{selectedProduct.sizes.map((variant, variantIndex) => <option value={variant.size} key={`${variant.size}-${variantIndex}`}>{variant.size} - LKR {variant.price}</option>)}</select></div>}
              {(!selectedProduct.sizes || selectedProduct.sizes.length === 0) && selectedProduct.price && <div className="modal-price"><span>Price</span><strong>LKR {selectedProduct.price} /-</strong></div>}
              {getCartItems([{ productId: selectedProduct.id, size: selectedSize, quantity: 1 }], products).length > 0 ? <><div className="product-quantity"><span>Quantity</span><div className="quantity-control"><button type="button" onClick={() => setQuantity(Math.max(0, quantity - 1))} disabled={quantity <= 0} aria-label="Decrease quantity"><Minus size={16} /></button><span aria-live="polite">{quantity}</span><button ref={increaseQuantityRef} type="button" onClick={() => setQuantity(Math.min(999, quantity + 1))} disabled={quantity >= 999} aria-label="Increase quantity"><Plus size={16} /></button></div></div><button className="modal-cancel" type="button" onClick={addToCart} disabled={quantity === 0}><ShoppingBag size={18} /> Add to cart</button><p className="cart-added-message" role="status">{addedMessage}</p></> : <p className="cart-unavailable">Contact us for pricing.</p>}
            </div>
          </div>
        </section>
      </div>}

      {cartOpen && <div className="product-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
        <section ref={cartDialogRef} className="product-modal cart-modal" role="dialog" aria-modal="true" aria-labelledby="cart-title">
          <button ref={cartCloseRef} className="modal-close" type="button" onClick={() => setCartOpen(false)} aria-label="Close cart"><X size={20} /></button>
          <div className="cart-content"><p className="modal-kicker">Commercial Trading</p><h2 id="cart-title">Your cart</h2>
            {cartItems.length === 0 ? <div className="cart-empty"><ShoppingBag size={28} /><p>Your cart is empty.</p><button type="button" onClick={() => setCartOpen(false)}>Continue shopping</button></div> : <>
              <div className="cart-items">{cartItems.map((item) => <div className="cart-item" key={`${item.productId}-${item.size}`}><div className="cart-item-info"><h3>{item.name}</h3>{item.size && <p>{item.size}</p>}<p>LKR {formatPrice(item.price)} each</p></div><div className="cart-item-actions"><strong>LKR {formatPrice(item.price * item.quantity)}</strong><div className="quantity-control"><button type="button" onClick={() => updateCartItem(item.productId, item.size, item.quantity - 1)} disabled={item.quantity <= 1} aria-label={`Decrease quantity of ${item.name} ${item.size}`}><Minus size={15} /></button><span aria-label="Quantity">{item.quantity}</span><button type="button" onClick={() => updateCartItem(item.productId, item.size, item.quantity + 1)} disabled={item.quantity >= 999} aria-label={`Increase quantity of ${item.name} ${item.size}`}><Plus size={15} /></button></div><button className="cart-remove" type="button" onClick={() => updateCartItem(item.productId, item.size, 0)} aria-label={`Remove ${item.name} ${item.size}`} title="Remove item"><Trash2 size={17} /></button></div></div>)}</div>
              <button className="cart-clear" type="button" onClick={() => { if (window.confirm("Remove all items from your cart?")) { cartCloseRef.current?.focus(); saveCart([]); } }}><Trash2 size={16} /> Clear cart</button><div className="cart-total"><span>Estimated subtotal</span><strong>LKR {formatPrice(subtotal)}</strong></div><p className="cart-note">Availability, delivery and final price will be confirmed by our team.</p><a className="cart-checkout" href={getWhatsAppOrderUrl(cartItems)} target="_blank" rel="noopener noreferrer" onClick={() => { saveCart([]); setCartOpen(false); }}><MessageCircle size={19} /> Send order via WhatsApp</a><button className="cart-continue" type="button" onClick={() => setCartOpen(false)}>Continue shopping</button>
            </>}
          </div>
        </section>
      </div>}
      {pageCount > 1 && <nav className="pagination" aria-label="Product pages"><button type="button" onClick={() => setPage(currentPage - 1)} disabled={currentPage === 1} aria-label="Previous page" title="Previous page"><ArrowLeft size={18} /></button><span aria-live="polite">Page {currentPage} of {pageCount}</span><button type="button" onClick={() => setPage(currentPage + 1)} disabled={currentPage === pageCount} aria-label="Next page" title="Next page"><ArrowRight size={18} /></button></nav>}
    </div>
  );
}