import type { Metadata } from "next";
import CategoryPage from "../components/category-page";

export const metadata: Metadata = { title: "Hardware Items | Commercial Trading" };

export default function HardwarePage() {
  return <CategoryPage category="Hardware Items" />;
}