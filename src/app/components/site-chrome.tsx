import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, Phone, Truck } from "lucide-react";

const whatsapp = "https://wa.me/94777395858";

export function SiteHeader() {
  return <>
    <div className="topbar"><div className="container topbar-inner"><span><MapPin size={13} /> KURUNEGALA, SRI LANKA</span><span className="topbar-right"><Truck size={15} /> ISLANDWIDE DELIVERY AVAILABLE</span><a href="tel:+94372220858"><Phone size={13} /> 037 222 0858</a><a href="tel:+94777395600"><Phone size={13} /> 077 395 600</a></div></div>
    <header className="header"><div className="container header-inner">
      <Link className="brand" href="/" aria-label="Commercial Trading home"><Image className="brand-logo brand-logo-header" src="/images/ctc-logo.png" alt="Commercial Trading CTC" width={506} height={304} priority /></Link>
     {/* <Link className="brand brand-footer" href="/" aria-label="Commercial Trading home"><Image className="brand-logo brand-logo-footer" src="/images/ctc-logo.PNG" alt="Commercial Trading CTC" width={506} height={304} /></Link> */}
      <nav className="navigation" aria-label="Main navigation"><Link href="/">Home</Link><Link href="/#product-catalogue">Product Catalogue</Link><Link href="/#about">About us</Link><a href="#contact">Contact</a></nav>
      <a className="header-contact" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} /> <span>Let&apos;s talk</span> <ArrowUpRight size={15} /></a>
    </div></header>
  </>;
}

export function SiteFooter() {
  return <footer id="contact"><div className="container"><div className="footer-main"><div className="footer-brand"><Link className="brand brand-footer" href="/" aria-label="Commercial Trading home"><Image className="brand-logo brand-logo-footer" src="/images/ctc-logo.PNG" alt="Commercial Trading CTC" width={506} height={304} /></Link><p>Trusted by more than 1,200 customers, we supply retailers, contractors and trade customers across Sri Lanka.</p></div><div><h3>EXPLORE</h3><Link href="/#collections">Our collections</Link><Link href="/#product-catalogue">Product Catalogue</Link><Link href="/#about">About us</Link></div><div><h3>VISIT US</h3><p>137 Main Street,<br />Kurunegala, Sri Lanka</p><p>Islandwide delivery available</p></div><div><h3>GET IN TOUCH</h3><a href="tel:+94372220858">037 222 0858</a><a href={whatsapp} target="_blank" rel="noreferrer">0777 395 858 <ArrowUpRight size={13} /></a><a className="footer-whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Message us on WhatsApp</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} COMMERCIAL TRADING. ALL RIGHTS RESERVED.</span><a href="#top">BACK TO TOP ↑</a></div></div></footer>;
}