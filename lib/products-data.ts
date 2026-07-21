export interface Product {
  id: string;
  name: string;
  slug?: string;
  tagline?: string;
  shopBenefit?: string;
  description: string;
  whyYoullLoveIt?: string[];
  price: number;
  category: string;
  imageColor: string; // Placeholder gradient, used when no image is set
  image?: string; // Data URL of uploaded product image
  isNew?: boolean;
  featured?: boolean;
  soldOut?: boolean;
  rating: number;
  reviews: number;
  ingredients: { name: string; description: string }[];
}

export const CATEGORIES = [
  "Milk",
  "Ghee & Butter",
  "Curd & Paneer",
  "Health Supplements",
];

