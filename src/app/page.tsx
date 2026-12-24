import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin, MessageCircle, PackageCheck, Phone, Truck } from "lucide-react";
import productData from "@/data/products.json";
import type { Product } from "@/lib/products";

const products = productData as Product[];
const whatsapp = "https://wa.me/94777395858";

function ProductCard({ product }: { product: Product }) {
  const enquiry = `${whatsapp}?text=${encodeURIComponent(`Hello Commercial Trading, I would like to enquire about ${product.name} (${product.category}).`)}`;
  return (
    <article className="product-card" id={`product-${product.id}`}>
      <div className="product-image"><Image src={product.image} alt={product.name} width={600} height={600} /></div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        {product.specifications && <p className="specifications">{product.specifications}</p>}
        {product.price && <p className="product-price">{product.price}</p>}
        <a className="product-link" href={enquiry} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16} /></a>
      </div>
    </article>
  );
}

function ProductSection({ category, id, number }: { category: Product["category"]; id: string; number: string }) {
  const items = products.filter((product) => product.category === category);
  return (
    <section className="catalogue-section" id={id}>
      <div className="section-heading"><div><p className="eyebrow"><span>{number}</span> OUR COLLECTION</p><h2>{category}</h2></div><span className="item-count">{items.length === 0 ? "PRODUCTS COMING SOON" : `${items.length} ${items.length === 1 ? "PRODUCT" : "PRODUCTS"}`}</span></div>
      {items.length > 0 ? <div className="product-grid">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div> : (
        <div className="empty-collection"><PackageCheck size={25} strokeWidth={1.3} /><div><h3>Our collection is being prepared.</h3><p>Looking for something specific? Get in touch with our team.</p></div><a href={whatsapp} target="_blank" rel="noreferrer">Make an enquiry <ArrowUpRight size={16} /></a></div>
      )}
    </section>
  );
}

export default function Home() {
  const featured = products.filter((product) => product.featured);
  return (
    <>
      <div className="topbar"><div className="container topbar-inner"><span><MapPin size={13} /> KURUNEGALA, SRI LANKA</span><span className="topbar-right"><Truck size={15} /> ISLANDWIDE DELIVERY AVAILABLE</span><a href="tel:+94372220858"><Phone size={13} /> 037 222 0858</a></div></div>
      <header className="header" id="home"><div className="container header-inner">
        <a className="brand" href="#home" aria-label="Commercial Trading home"><span className="brand-mark">CTC<span>.</span></span><span className="brand-name">COMMERCIAL<br /><strong>TRADING</strong></span></a>
        <nav className="navigation" aria-label="Main navigation"><a href="#home">Home</a><a href="#collections">Our collections</a><a href="#about">About us</a><a href="#contact">Contact</a></nav>
        <a className="header-contact" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} /> <span>Let&apos;s talk</span> <ArrowUpRight size={15} /></a>
      </div></header>
      <main>
        <section className="hero"><div className="container hero-content"><p className="hero-label"><span /> YOUR TRUSTED TRADING PARTNER</p><h1>Hardware &amp; ceramics<br /><em>for the work ahead.</em></h1><p className="hero-copy">A dependable source for the products that keep your business moving. From Kurunegala to all across Sri Lanka.</p><div className="hero-actions"><a className="button button-gold" href="#collections">Explore our collections <ArrowRight size={17} /></a><a className="hero-contact" href="tel:+94372220858"><Phone size={16} /> 037 222 0858</a></div><div className="hero-bottom"><span>COMMERCIAL TRADING COMPANY</span><a href="#collections">SCROLL TO EXPLORE <ArrowDown size={14} /></a></div></div></section>
        <div className="trust-bar"><div className="container trust-inner"><div><PackageCheck size={23} strokeWidth={1.4} /><span><strong>Wholesale &amp; distribution</strong><small>For businesses across Sri Lanka</small></span></div><div><Truck size={25} strokeWidth={1.4} /><span><strong>Islandwide delivery</strong><small>From Kurunegala to your doorstep</small></span></div><div><MessageCircle size={23} strokeWidth={1.4} /><span><strong>Here to help</strong><small>Friendly support, just a message away</small></span></div></div></div>
        <section className="collections container" id="collections"><div className="intro-heading"><div><p className="eyebrow"><span>01</span> EXPLORE BY CATEGORY</p><h2>Find what you need.</h2></div><p>Thoughtfully sourced essentials for retailers, contractors, and businesses of all sizes.</p></div>
          <div className="category-grid"><a href="#hardware" className="category-card category-hardware"><div className="category-shade" /><div className="category-top"><span>THE COLLECTION</span><span>01 / 02</span></div><div className="category-content"><p>TOOLS &amp; ESSENTIALS</p><h3>Hardware Items</h3><span>Explore hardware <ArrowUpRight size={17} /></span></div></a><a href="#ceramic" className="category-card category-ceramic"><div className="category-shade" /><div className="category-top"><span>THE COLLECTION</span><span>02 / 02</span></div><div className="category-content"><p>FINISHES &amp; DETAILS</p><h3>Ceramic Items</h3><span>Explore ceramics <ArrowUpRight size={17} /></span></div></a></div>
        </section>
        <section className="about-band" id="about"><div className="container about-inner"><div><p className="eyebrow"><span>02</span> THE CTC APPROACH</p><h2>Good business starts<br /><em>with good partners.</em></h2></div><div className="about-copy"><p>Commercial Trading is a wholesale trading and distribution company based in Kurunegala, serving businesses throughout Sri Lanka.</p><p>Whether you run a hardware shop, manage a project, or stock a retail store, we&apos;re here to help you find what you need.</p><a href="#contact">GET TO KNOW US <ArrowRight size={16} /></a></div><span className="about-watermark" aria-hidden="true">CTC</span></div></section>
        <div className="container catalogue" id="products"><div className="catalogue-title"><div><p className="eyebrow"><span>03</span> THE PRODUCT CATALOGUE</p><h2>Made for everyday work.</h2></div><p>Explore our collections and speak directly with our team about your requirements.</p></div>
          {featured.length > 0 && <section className="featured"><div className="section-heading"><h2>Featured products</h2></div><div className="product-grid">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div></section>}
          <ProductSection category="Hardware Items" id="hardware" number="01" /><ProductSection category="Ceramic Items" id="ceramic" number="02" />
        </div>
        <section className="delivery"><div className="container delivery-inner"><div className="delivery-icon"><Truck size={32} strokeWidth={1.2} /></div><div><p className="eyebrow">WHEREVER BUSINESS TAKES YOU</p><h2>From Kurunegala, islandwide.</h2><p>Wherever you are in Sri Lanka, let&apos;s get your business what it needs.</p></div><a className="button button-light" href={whatsapp} target="_blank" rel="noreferrer">Enquire about delivery <ArrowUpRight size={17} /></a></div></section>
      </main>
      <footer id="contact"><div className="container"><div className="footer-main"><div className="footer-brand"><a className="brand brand-footer" href="#home"><span className="brand-mark">CTC<span>.</span></span><span className="brand-name">COMMERCIAL<br /><strong>TRADING</strong></span></a><p>Your partner in wholesale trading and distribution, from Kurunegala to the rest of Sri Lanka.</p></div><div><h3>EXPLORE</h3><a href="#collections">Our collections</a><a href="#hardware">Hardware items</a><a href="#ceramic">Ceramic items</a><a href="#about">About us</a></div><div><h3>VISIT US</h3><p>137 Main Street,<br />Kurunegala, Sri Lanka</p><p>Islandwide delivery available</p></div><div><h3>GET IN TOUCH</h3><a href="tel:+94372220858">037 222 0858</a><a href={whatsapp} target="_blank" rel="noreferrer">0777 395 858 <ArrowUpRight size={13} /></a><a className="footer-whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Message us on WhatsApp</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} COMMERCIAL TRADING. ALL RIGHTS RESERVED.</span><a href="#home">BACK TO TOP ↑</a></div></div></footer>
    </>
  );
}