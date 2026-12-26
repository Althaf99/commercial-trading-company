import { ArrowDown, ArrowRight, ArrowUpRight, MessageCircle, PackageCheck, Phone, Truck } from "lucide-react";
import { SiteFooter, SiteHeader } from "./components/site-chrome";
import CatalogueGrid from "./components/catalogue-grid";
import productData from "@/data/products.json";
import type { Product } from "@/lib/products";

const whatsapp = "https://wa.me/94777395858";

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <section className="hero"><div className="container hero-content"><p className="hero-label"><span /> SRI LANKA’S WHOLESALE HARDWARE SUPPLIER</p><h1>Hardware supply,<br /><em>built for the trade.</em></h1><p className="hero-copy">Trusted by 1,200+ customers, and backed by leading experience in wholesale hardware distribution, we supply dependable products to businesses, contractors and trade customers across Sri Lanka.</p><div className="hero-actions"><a className="button button-gold" href="#collections">Explore the wholesale range <ArrowRight size={17} /></a><a className="hero-contact" href="tel:+94777395600"><Phone size={16} /> 077 395 600</a></div><div className="hero-bottom"><span>COMMERCIAL TRADING COMPANY</span><a href="#collections">SCROLL TO EXPLORE <ArrowDown size={14} /></a></div></div></section>
        <div className="trust-bar"><div className="container trust-inner"><div><PackageCheck size={23} strokeWidth={1.4} /><span><strong>Wholesale &amp; distribution</strong><small>For businesses across Sri Lanka</small></span></div><div><Truck size={25} strokeWidth={1.4} /><span><strong>Islandwide delivery</strong><small>From Kurunegala to your doorstep</small></span></div><div><MessageCircle size={23} strokeWidth={1.4} /><span><strong>1,200+ customers</strong><small>Across Sri Lanka</small></span></div></div></div>
        <section className="collections container" id="collections"><div className="intro-heading"><div><p className="eyebrow"><span>01</span> EXPLORE THE WHOLESALE RANGE</p><h2>Supply your business.</h2></div><p>Reliable wholesale hardware for retailers, contractors, projects and bulk trade customers across Sri Lanka.</p></div>
          <div className="category-grid category-grid-single"><a href="#product-catalogue" className="category-card category-hardware category-card-single"><div className="category-shade" /><div className="category-top"><span>THE COLLECTION</span><span>01 / 01</span></div><div className="category-content"><p>TOOLS &amp; ESSENTIALS</p><h3>Hardware Items</h3><span>Browse catalogue <ArrowUpRight size={17} /></span></div></a></div>
        </section>
        <section className="home-catalogue" id="product-catalogue"><div className="container"><div className="catalogue-title"><div><p className="eyebrow"><span>02</span> WHOLESALE HARDWARE CATALOGUE</p><h2>Browse our products.</h2></div><p>Search by product name or select a category to narrow the range.</p></div><CatalogueGrid products={productData as Product[]} /></div></section>
        <section className="about-band" id="about"><div className="container about-inner"><div><p className="eyebrow"><span>03</span> THE CTC APPROACH</p><h2>Built on experience.<br /><em>Driven by supply.</em></h2></div><div className="about-copy"><p>With more than 1,200 customers, Commercial Trading is an experienced wholesale hardware supplier based in Kurunegala, serving retailers, contractors and businesses throughout Sri Lanka.</p><p>Our team understands trade requirements and helps you source the hardware needed for dependable supply, daily operations and larger projects.</p><a href="#contact">GET TO KNOW US <ArrowRight size={16} /></a></div><span className="about-watermark" aria-hidden="true">CTC</span></div></section>
        <section className="delivery"><div className="container delivery-inner"><div className="delivery-icon"><Truck size={32} strokeWidth={1.2} /></div><div><p className="eyebrow">WHEREVER BUSINESS TAKES YOU</p><h2>From Kurunegala, islandwide.</h2><p>Wherever you are in Sri Lanka, let&apos;s get your business what it needs.</p></div><a className="button button-light" href={whatsapp} target="_blank" rel="noreferrer">Enquire about delivery <ArrowUpRight size={17} /></a></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}