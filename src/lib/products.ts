export type ProductSize = {
  size: string;
  price: string;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  description?: string;
  specifications?: string;
  price?: string;
  sizes?: ProductSize[];
  featured?: boolean;
};