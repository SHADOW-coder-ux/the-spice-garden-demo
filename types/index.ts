import type { ReactNode } from "react";

export type FadeDirection = "up" | "down" | "left" | "right";

export type MenuCategoryId =
  | "starters"
  | "main-course"
  | "gujarati-specials"
  | "breads"
  | "rice-biryani"
  | "beverages"
  | "desserts";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  tagline: string;
}

export interface PopularDish {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isVeg: boolean;
  badge?: string;
  spiceLevel?: "Mild" | "Medium" | "Rich";
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  price: number;
  isVeg: boolean;
  isChefSpecial?: boolean;
  spiceLevel?: "Mild" | "Medium" | "Spicy" | "Sweet";
  servingNote?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: "leaf" | "flame" | "users" | "heart";
}

export interface TestimonialItem {
  id: string;
  guestName: string;
  area: string;
  visitContext: string;
  quote: string;
  favouriteDish: string;
}

export interface NavLinkConfig {
  path: string;
  name: string;
  offset: number;
}

export interface NavMobileLinkConfig extends NavLinkConfig {
  icon?: ReactNode;
}
