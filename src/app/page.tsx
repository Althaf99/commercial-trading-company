import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MessageCircle, PackageCheck, Phone, Truck } from "lucide-react";
import { SiteFooter, SiteHeader } from "./components/site-chrome";

const whatsapp = "https://wa.me/94777395858";

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <section className="hero"><div className="container hero-content"><p className="hero-label"><span /> YOUR TRUSTED TRADING PARTNER</p><h1>Hardware<br /><em>for the work ahead.</em></h1><p className="hero-copy">A dependable source for the products that keep your business moving. From Kurunegala to all across Sri Lanka.</p><div className="hero-actions"><a className="button button-gold" href="#collections">Explore our collections <ArrowRight size={17} /></a><a className="hero-contact" href="tel:+94372220858"><Phone size={16} /> 037 222 0858</a></div><div className="hero-bottom"><span>COMMERCIAL TRADING COMPANY</span><a href="#collections">SCROLL TO EXPLORE <ArrowDown size={14} /></a></div></div></section>
        <div className="trust-bar"><div className="container trust-inner"><div><PackageCheck size={23} strokeWidth={1.4} /><span><strong>Wholesale &amp; distribution</strong><small>For businesses across Sri Lanka</small></span></div><div><Truck size={25} strokeWidth={1.4} /><span><strong>Islandwide delivery</strong><small>From Kurunegala to your doorstep</small></span></div><div><MessageCircle size={23} strokeWidth={1.4} /><span><strong>Here to help</strong><small>Friendly support, just a message away</small></span></div></div></div>
        <section className="collections container" id="collections"><div className="intro-heading"><div><p className="eyebrow"><span>01</span> EXPLORE BY CATEGORY</p><h2>Find what you need.</h2></div><p>Thoughtfully sourced essentials for retailers, contractors, and businesses of all sizes.</p></div>
          <div className="category-grid category-grid-single"><Link href="/hardware" className="category-card category-hardware category-card-single"><div className="category-shade" /><div className="category-top"><span>THE COLLECTION</span><span>01 / 01</span></div><div className="category-content"><p>TOOLS &amp; ESSENTIALS</p><h3>Hardware Items</h3><span>Explore hardware <ArrowUpRight size={17} /></span></div></Link></div>
        </section>
        <section className="about-band" id="about"><div className="container about-inner"><div><p className="eyebrow"><span>02</span> THE CTC APPROACH</p><h2>Good business starts<br /><em>with good partners.</em></h2></div><div className="about-copy"><p>Commercial Trading is a wholesale trading and distribution company based in Kurunegala, serving businesses throughout Sri Lanka.</p><p>Whether you run a hardware shop, manage a project, or stock a retail store, we&apos;re here to help you find what you need.</p><a href="#contact">GET TO KNOW US <ArrowRight size={16} /></a></div><span className="about-watermark" aria-hidden="true">CTC</span></div></section>
        <section className="delivery"><div className="container delivery-inner"><div className="delivery-icon"><Truck size={32} strokeWidth={1.2} /></div><div><p className="eyebrow">WHEREVER BUSINESS TAKES YOU</p><h2>From Kurunegala, islandwide.</h2><p>Wherever you are in Sri Lanka, let&apos;s get your business what it needs.</p></div><a className="button button-light" href={whatsapp} target="_blank" rel="noreferrer">Enquire about delivery <ArrowUpRight size={17} /></a></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}