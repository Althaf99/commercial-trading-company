import type { Metadata } from "next";
import "./globals.css";
import "./brand.css";
import "./catalogue.css";

export const metadata: Metadata = {
  title: "Commercial Trading | Hardware in Sri Lanka",
  description: "Explore hardware items from Commercial Trading, a wholesale trading and distribution company in Kurunegala, Sri Lanka.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}