import Link from "next/link";

import productData from "@/data/products.json";
import type { Product } from "@/lib/products";
import CatalogueGrid from "./catalogue-grid";
import { SiteFooter, SiteHeader } from "./site-chrome";

export default function CategoryPage({ category }: { category: Product["category"] }) {

  const products = productData as Product[];
  return <div id="top" className="category-page hardware-page">
    <SiteHeader />
    <main>
      <div className="category-page-banner"><div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>{category}</span></nav>
        <p className="eyebrow">THE COMMERCIAL TRADING COLLECTION</p>
        <h1>{category}</h1>
        <p>Explore hardware essentials for your business and projects.</p>
      </div></div>
      <section className="category-listing"><div className="container">
        <div className="category-listing-heading"><div><p className="eyebrow">OUR PRODUCTS</p><h2>Explore the collection.</h2></div></div>
        <CatalogueGrid products={products} />
      </div></section>
    </main>
    <SiteFooter />
  </div>;
}