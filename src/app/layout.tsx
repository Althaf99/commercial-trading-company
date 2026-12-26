import type { Metadata } from "next";
import "./globals.css";
import "./brand.css";
import "./catalogue.css";

export const metadata: Metadata = {
  title: "Commercial Trading | Wholesale Hardware Supplier in Sri Lanka",
  description: "Commercial Trading is a trusted wholesale hardware supplier serving more than 1,200 customers across Sri Lanka.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}