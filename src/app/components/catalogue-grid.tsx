"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, PackageCheck, Search, X } from "lucide-react";
import type { Product } from "@/lib/products";

const PAGE_SIZE = 8;

export default function CatalogueGrid({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("All Categories");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastCardRef = useRef<HTMLElement | null>(null);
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
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      lastCardRef.current?.focus();
    };
  }, [selectedProduct]);

  function openModal(product: Product, card: HTMLElement) {
    lastCardRef.current = card;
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

  return (
    <div className="catalogue-browser">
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
            <article className="product-card catalogue-card" key={`${product.id}-${index}`} tabIndex={0} role="button" aria-haspopup="dialog" onClick={(event) => openModal(product, event.currentTarget)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openModal(product, event.currentTarget); } }}>
              <div className="product-image"><Image src={product.image} alt={product.name} width={600} height={600} /></div>
              <div className="product-info">
                <h2>{product.name}</h2>
                {product.description && <p className="product-description">{product.description}</p>}
                {product.specifications && <p className="specifications">{product.specifications}</p>}
                {(!product.sizes || product.sizes.length === 0) && product.price && <p className="product-price">LKR {product.price} /-</p>}
                {product.sizes?.length === 1 && <p className="product-price">LKR {product.sizes[0].price} /-</p>}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalogue-empty"><PackageCheck size={30} strokeWidth={1.4} /><h2>{products.length ? "No products found" : "This collection is being prepared"}</h2><p>{products.length ? "Try a different search term." : "Please check back soon or get in touch with our team."}</p></div>
      )}
      {selectedProduct && <div className="product-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
        <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
          <button ref={closeButtonRef} className="modal-close" type="button" onClick={closeModal} aria-label="Close product details"><X size={20} /></button>
          <div className="modal-layout">
            <div className="modal-image"><Image src={selectedProduct.image} alt={selectedProduct.name} width={900} height={900} /></div>
            <div className="modal-details">
              <p className="modal-kicker">Commercial Trading</p>
              <h2 id="product-modal-title">{selectedProduct.name}</h2>
              {selectedProduct.description && <p className="modal-description">{selectedProduct.description}</p>}
              {selectedProduct.specifications && <div className="modal-specifications"><h3>Specifications</h3><p>{selectedProduct.specifications}</p></div>}
              {selectedProduct.sizes && selectedProduct.sizes.length > 0 && <div className="modal-sizes"><h3>Available sizes &amp; prices</h3>{selectedProduct.sizes.map((variant, variantIndex) => <div className="size-row" key={`${variant.size}-${variantIndex}`}><span>{variant.size}</span><strong>LKR {variant.price} /-</strong></div>)}</div>}
              {(!selectedProduct.sizes || selectedProduct.sizes.length === 0) && selectedProduct.price && <div className="modal-price"><span>Price</span><strong>LKR {selectedProduct.price} /-</strong></div>}
              <button className="modal-cancel" type="button" onClick={closeModal}>Cancel</button>
            </div>
          </div>
        </section>
      </div>}

      {pageCount > 1 && <nav className="pagination" aria-label="Product pages">
        <button type="button" onClick={() => setPage(currentPage - 1)} disabled={currentPage === 1} aria-label="Previous page" title="Previous page"><ArrowLeft size={18} /></button>
        <span aria-live="polite">Page {currentPage} of {pageCount}</span>
        <button type="button" onClick={() => setPage(currentPage + 1)} disabled={currentPage === pageCount} aria-label="Next page" title="Next page"><ArrowRight size={18} /></button>
      </nav>}
    </div>
  );
}