import type { TestimonialItem, WhyChooseUsItem } from "@/types";

export const whyChooseUsItems: WhyChooseUsItem[] = [
  {
    id: "fresh-ingredients",
    title: "Fresh Ingredients",
    description:
      "Locally sourced seasonal vegetables from Gujarat farms, pure cow ghee, and whole spices ground fresh in-house every morning.",
    iconName: "leaf",
  },
  {
    id: "authentic-taste",
    title: "Authentic Taste",
    description:
      "Recipes balanced with heritage care — from tangy-sweet Gujarati kadhi to smoky 24-hour charcoal-simmered Dal Makhani.",
    iconName: "flame",
  },
  {
    id: "family-friendly",
    title: "Family-Friendly Dining",
    description:
      "Spacious, calm, and welcoming seating designed for weekend family lunches, senior-friendly comfort, and celebratory dinners.",
    iconName: "users",
  },
  {
    id: "great-hospitality",
    title: "Great Hospitality",
    description:
      "Warm Gujarati mehman-nawazi with attentive table service, clean kitchens, and effortless WhatsApp table or takeaway orders.",
    iconName: "heart",
  },
];

/**
 * Sample Demo Reviews — Clearly presented in UI as illustrative demo content
 * for showcasing a customer testimonials section to prospective restaurant owners.
 */
export const demoTestimonials: TestimonialItem[] = [
  {
    id: "demo-review-1",
    guestName: "Aarav & Meera Patel",
    area: "Bodakdev, Ahmedabad (Sample Profile)",
    visitContext: "Family Sunday Lunch",
    quote:
      "The Royal Gujarati Thali felt just like a festive home feast — piping hot fulka rotlis, balanced kadhi, and wonderfully attentive servers.",
    favouriteDish: "Royal Gujarati Thali",
  },
  {
    id: "demo-review-2",
    guestName: "Rohan Shah",
    area: "Prahlad Nagar, Ahmedabad (Sample Profile)",
    visitContext: "Dinner with Friends",
    quote:
      "Smoky Paneer Tikka Angara paired with Garlic Butter Naan and Dal Makhani was outstanding. Ordering ahead on WhatsApp made pickup effortless.",
    favouriteDish: "Paneer Tikka & Dal Makhani",
  },
  {
    id: "demo-review-3",
    guestName: "Kavita Desai",
    area: "Navrangpura, Ahmedabad (Sample Profile)",
    visitContext: "Anniversary Dinner",
    quote:
      "Warm lighting, peaceful ambience, and consistent taste across every course. The Subz Dum Biryani and Kesar Gulab Jamun ended our evening on a high note.",
    favouriteDish: "Subz Dum Veg Biryani",
  },
];
