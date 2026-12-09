export interface CategoryItem {
  id: number;
  slug: string;
  name: string;
  sortOrder: number;
  isActive: boolean;
}

export interface Dish {
  id: number;
  name: string;
  category: string;
  categoryName?: string;
  tag: string;
  price: number;
  halfPrice?: number | null;
  rating: string;
  desc: string;
  image: string;
  imageUrl?: string | null;
  imageMediaId?: number | null;
  isAvailable?: boolean;
}

export type PortionSize = "1kg" | "half";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
  image: string;
  portion?: PortionSize;
  basePrice?: number;
  halfPrice?: number | null;
}

export function getHalfPrice(
  fullPrice: number,
  customHalfPrice?: number | null
): number {
  if (customHalfPrice != null && customHalfPrice > 0) {
    return customHalfPrice;
  }
  return Math.round(fullPrice / 2);
}
