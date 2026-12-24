export type Product = {
  id: string;
  name: string;
  category: "Hardware Items" | "Ceramic Items";
  image: string;
  specifications?: string;
  price?: string;
  featured?: boolean;
};