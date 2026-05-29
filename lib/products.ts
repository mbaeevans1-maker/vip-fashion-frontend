export type Product = {
  id: string;
  name: string;
  category: "shoes" | "wedding" | "suits" | "accessories";
  price?: string;
  image: string;
  description?: string;
  inStock?: boolean;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Luxury Wedding Dress",
    category: "wedding",
    image: "/images/sample.jpg",
    description: "Elegant premium wedding gown collection",
    inStock: true,
  },
];