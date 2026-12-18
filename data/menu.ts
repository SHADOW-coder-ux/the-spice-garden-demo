import type { MenuCategory, MenuItem, PopularDish } from "@/types";

export const popularDishes: PopularDish[] = [
  {
    id: "paneer-tikka-angara",
    name: "Paneer Tikka Angara",
    description:
      "Charcoal-roasted malai paneer marinated in hung curd, Kashmiri chilli, and aromatic ajwain, served with mint chutney.",
    price: 320,
    image: "/images/paneer-tikka.jpg",
    isVeg: true,
    badge: "Chef's Signature",
    spiceLevel: "Medium",
  },
  {
    id: "royal-gujarati-thali",
    name: "Royal Gujarati Thali",
    description:
      "A festive kansa platter featuring farsan, seasonal shaak, kathol, Gujarati dal, kadhi, ghee-brushed rotli, khichdi, chaas, and sweet.",
    price: 450,
    image: "/images/gujarati-thali.jpg",
    isVeg: true,
    badge: "Ahmedabad Favourite",
    spiceLevel: "Mild",
  },
  {
    id: "classic-punjabi-thali",
    name: "Classic Punjabi Thali",
    description:
      "Hearty platter with Paneer Butter Masala, slow-cooked Dal Makhani, jeera rice, garlic butter naan, boondi raita, and gulab jamun.",
    price: 490,
    image: "/images/punjabi-thali.jpg",
    isVeg: true,
    badge: "Best Seller",
    spiceLevel: "Rich",
  },
  {
    id: "dal-makhani",
    name: "Slow-Simmered Dal Makhani",
    description:
      "Whole black urad lentils simmered overnight over charcoal with vine-ripened tomato puree, white butter, and fresh cream.",
    price: 340,
    image: "/images/dal-makhani.jpg",
    isVeg: true,
    badge: "24-Hr Simmered",
    spiceLevel: "Rich",
  },
  {
    id: "garlic-butter-naan",
    name: "Garlic & Butter Naan",
    description:
      "Hand-stretched clay-tandoor flatbread blistered crisp, brushed generously with pure butter, roasted garlic, and fresh coriander.",
    price: 85,
    image: "/images/butter-naan.jpg",
    isVeg: true,
    spiceLevel: "Mild",
  },
  {
    id: "subz-dum-veg-biryani",
    name: "Subz Dum Veg Biryani",
    description:
      "Aged basmati rice slow-cooked on dum with saffron milk, seasonal garden vegetables, caramelized onions, and cooling boondi raita.",
    price: 360,
    image: "/images/veg-biryani.jpg",
    isVeg: true,
    badge: "Aromatic Dum",
    spiceLevel: "Medium",
  },
  {
    id: "hara-bhara-kabab",
    name: "Crispy Hara Bhara Kabab",
    description:
      "Golden pan-seared spinach, green pea, and roasted chana patties stuffed with spiced paneer and topped with toasted cashews.",
    price: 280,
    image: "/images/hara-bhara-kabab.jpg",
    isVeg: true,
    spiceLevel: "Mild",
  },
];

export const menuCategories: MenuCategory[] = [
  {
    id: "starters",
    label: "Starters",
    tagline: "Tandoor-charred skewers, crispy farsan, and spiced small plates",
  },
  {
    id: "main-course",
    label: "Main Course",
    tagline: "Rich North Indian gravies and slow-simmered lentil classics",
  },
  {
    id: "gujarati-specials",
    label: "Gujarati Specials",
    tagline: "Authentic heritage flavours from kitchens across Gujarat",
  },
  {
    id: "breads",
    label: "Breads",
    tagline: "Clay-oven naans, flaky parathas, and soft ghee fulka rotlis",
  },
  {
    id: "rice-biryani",
    label: "Rice and Biryani",
    tagline: "Saffron-infused dum biryanis, pulao, and comforting khichdi",
  },
  {
    id: "beverages",
    label: "Beverages",
    tagline: "Churned kulhad lassi, spiced chaas, and refreshing coolers",
  },
  {
    id: "desserts",
    label: "Desserts",
    tagline: "Warm syrup-soaked classics and chilled saffron delicacies",
  },
];

export const completeMenuItems: MenuItem[] = [
  // Starters
  {
    id: "st-1",
    category: "starters",
    name: "Paneer Tikka Angara",
    description:
      "Smoky tandoor cottage cheese cubes marinated in hung curd, Kashmiri chilli, and roasted gram flour.",
    price: 320,
    isVeg: true,
    isChefSpecial: true,
    spiceLevel: "Medium",
  },
  {
    id: "st-2",
    category: "starters",
    name: "Crispy Hara Bhara Kabab",
    description:
      "Spinach, green peas, and potato medallions crowned with golden cashews and served with mint-coriander dip.",
    price: 280,
    isVeg: true,
    spiceLevel: "Mild",
  },
  {
    id: "st-3",
    category: "starters",
    name: "Malai Broccoli & Baby Corn",
    description:
      "Creamy cardamom-cheddar marinated florets roasted in the clay oven for a delicate charred finish.",
    price: 310,
    isVeg: true,
    spiceLevel: "Mild",
  },
  {
    id: "st-4",
    category: "starters",
    name: "Dahi Ke Sholey",
    description:
      "Crisp golden bread rolls filled with spiced hung yogurt, bell peppers, ginger, and fresh coriander.",
    price: 270,
    isVeg: true,
    isChefSpecial: true,
    spiceLevel: "Medium",
  },
  {
    id: "st-5",
    category: "starters",
    name: "Tandoori Stuffed Mushroom",
    description:
      "Button mushrooms stuffed with spiced paneer and herbs, glazed over glowing charcoal.",
    price: 300,
    isVeg: true,
    spiceLevel: "Medium",
  },

  // Main Course
  {
    id: "mc-1",
    category: "main-course",
    name: "Slow-Simmered Dal Makhani",
    description:
      "Black lentils cooked gently for 24 hours with tomato, ginger, white butter, and a touch of cream.",
    price: 340,
    isVeg: true,
    isChefSpecial: true,
    spiceLevel: "Mild",
  },
  {
    id: "mc-2",
    category: "main-course",
    name: "Paneer Lababdar",
    description:
      "Soft paneer cubes in a velvety tomato-cashew gravy finished with grated cottage cheese and kasuri methi.",
    price: 360,
    isVeg: true,
    isChefSpecial: true,
    spiceLevel: "Medium",
  },
  {
    id: "mc-3",
    category: "main-course",
    name: "Kadai Paneer",
    description:
      "Cottage cheese tossed with crunchy capsicum, onions, and freshly pounded coriander-red chilli masala.",
    price: 350,
    isVeg: true,
    spiceLevel: "Spicy",
  },
  {
    id: "mc-4",
    category: "main-course",
    name: "Kaju Curry",
    description:
      "Whole golden roasted cashews simmered in a mildly sweet, rich saffron and onion-tomato gravy.",
    price: 390,
    isVeg: true,
    spiceLevel: "Mild",
  },
  {
    id: "mc-5",
    category: "main-course",
    name: "Classic Punjabi Thali",
    description:
      "Complete meal with Paneer Butter Masala, Dal Makhani, veg dry sabzi, jeera rice, 2 butter naans, raita, and sweet.",
    price: 490,
    isVeg: true,
    isChefSpecial: true,
    servingNote: "Serves 1 generously",
  },

  // Gujarati Specials
  {
    id: "gj-1",
    category: "gujarati-specials",
    name: "Royal Gujarati Thali",
    description:
      "Unlimited traditional dining experience: 2 farsan, 3 seasonal shaak, kathol, Gujarati dal, kadhi, fulka rotli, rice, chaas & sweet.",
    price: 450,
    isVeg: true,
    isChefSpecial: true,
    servingNote: "House Signature",
  },
  {
    id: "gj-2",
    category: "gujarati-specials",
    name: "Surti Undhiyu (Seasonal)",
    description:
      "Slow-cooked medley of winter vegetables, muthiya dumplings, green garlic, coconut, and aromatic spices.",
    price: 340,
    isVeg: true,
    isChefSpecial: true,
    spiceLevel: "Medium",
  },
  {
    id: "gj-3",
    category: "gujarati-specials",
    name: "Kathiyawadi Sev Tameta",
    description:
      "Tangy spiced tomato curry finished with garlic tempering and crisp golden Ratlami sev.",
    price: 250,
    isVeg: true,
    spiceLevel: "Medium",
  },
  {
    id: "gj-4",
    category: "gujarati-specials",
    name: "Lasaniya Batata & Bajra Rotla",
    description:
      "Fiery Kathiyawadi garlic baby potatoes paired with hand-patted pearl millet rotla and white butter.",
    price: 290,
    isVeg: true,
    spiceLevel: "Spicy",
  },
  {
    id: "gj-5",
    category: "gujarati-specials",
    name: "Khaman Dhokla & Khandvi Platter",
    description:
      "Steamed spongy besan dhokla and delicate rolled khandvi tempered with mustard seeds, curry leaves, and fresh coconut.",
    price: 210,
    isVeg: true,
    spiceLevel: "Mild",
  },

  // Breads
  {
    id: "br-1",
    category: "breads",
    name: "Butter Naan",
    description:
      "Soft, pillowy refined-flour tandoori bread brushed with melted Amul butter.",
    price: 70,
    isVeg: true,
  },
  {
    id: "br-2",
    category: "breads",
    name: "Roasted Garlic & Butter Naan",
    description:
      "Tandoor-baked naan topped with minced golden garlic, butter, and fresh coriander.",
    price: 85,
    isVeg: true,
    isChefSpecial: true,
  },
  {
    id: "br-3",
    category: "breads",
    name: "Tandoori Butter Roti",
    description:
      "Whole-wheat flatbread baked crisp on the clay oven walls and glazed with pure ghee.",
    price: 45,
    isVeg: true,
  },
  {
    id: "br-4",
    category: "breads",
    name: "Ghee Fulka Rotli (Set of 3)",
    description:
      "Paper-thin homemade whole-wheat rotlis puffed over open flame and brushed with cow ghee.",
    price: 75,
    isVeg: true,
  },
  {
    id: "br-5",
    category: "breads",
    name: "Chur Chur Lachha Paratha",
    description:
      "Multi-layered flaky whole-wheat paratha crushed gently with spiced butter and ajwain.",
    price: 95,
    isVeg: true,
  },

  // Rice and Biryani
  {
    id: "rb-1",
    category: "rice-biryani",
    name: "Subz Dum Veg Biryani",
    description:
      "Long-grain basmati layered with spiced vegetables, saffron, mint, and birista, served with boondi raita.",
    price: 360,
    isVeg: true,
    isChefSpecial: true,
    spiceLevel: "Medium",
  },
  {
    id: "rb-2",
    category: "rice-biryani",
    name: "Hyderabadi Paneer Tikka Biryani",
    description:
      "Smoky char-grilled paneer tikka folded into fragrant dum-cooked biryani rice and roasted cashews.",
    price: 390,
    isVeg: true,
    spiceLevel: "Medium",
  },
  {
    id: "rb-3",
    category: "rice-biryani",
    name: "Kathiyawadi Masala Khichdi & Kadhi",
    description:
      "Comforting spiced lentil-and-rice khichdi drizzled with pure ghee, served alongside sweet-tangy Gujarati kadhi.",
    price: 270,
    isVeg: true,
    isChefSpecial: true,
    spiceLevel: "Mild",
  },
  {
    id: "rb-4",
    category: "rice-biryani",
    name: "Kashmiri Dry Fruit Pulao",
    description:
      "Delicately sweetened saffron pulao studded with toasted almonds, cashews, raisins, and green peas.",
    price: 310,
    isVeg: true,
    spiceLevel: "Mild",
  },
  {
    id: "rb-5",
    category: "rice-biryani",
    name: "Jeera Ghee Basmati Rice",
    description:
      "Fluffy aged basmati rice tempered with crackling cumin seeds and aromatic desi ghee.",
    price: 210,
    isVeg: true,
  },

  // Beverages
  {
    id: "bv-1",
    category: "beverages",
    name: "Kesar Mango Kulhad Lassi",
    description:
      "Thick hand-churned yogurt blended with Alphonso mango pulp, saffron strands, and crushed pistachios.",
    price: 150,
    isVeg: true,
    isChefSpecial: true,
  },
  {
    id: "bv-2",
    category: "beverages",
    name: "Smoked Masala Chaas",
    description:
      "Cooling Gujarati buttermilk spiced with roasted cumin, black salt, mint, and fresh coriander.",
    price: 80,
    isVeg: true,
  },
  {
    id: "bv-3",
    category: "beverages",
    name: "Rose & Cardamom Sweet Lassi",
    description:
      "Velvety chilled curd whisked with organic rose water, green cardamom, and malai topping.",
    price: 135,
    isVeg: true,
  },
  {
    id: "bv-4",
    category: "beverages",
    name: "Kokum & Jeera Fizz",
    description:
      "Refreshing coastal kokum cooler balanced with roasted cumin and sparkling soda.",
    price: 120,
    isVeg: true,
  },
  {
    id: "bv-5",
    category: "beverages",
    name: "Adrak Elaichi Masala Chai",
    description:
      "Slow-brewed Assam tea infused with crushed ginger, green cardamom, and whole milk.",
    price: 70,
    isVeg: true,
  },

  // Desserts
  {
    id: "ds-1",
    category: "desserts",
    name: "Warm Kesar Gulab Jamun (2 Pcs)",
    description:
      "Melt-in-mouth khoya dumplings soaked in warm cardamom-saffron syrup, topped with slivered pistachios.",
    price: 140,
    isVeg: true,
    isChefSpecial: true,
    spiceLevel: "Sweet",
  },
  {
    id: "ds-2",
    category: "desserts",
    name: "Kesar Pista Shrikhand",
    description:
      "Silky strained-curd Gujarati delicacy infused with Kashmiri saffron, nutmeg, and roasted pistachios.",
    price: 160,
    isVeg: true,
    spiceLevel: "Sweet",
  },
  {
    id: "ds-3",
    category: "desserts",
    name: "Gajar & Moong Dal Halwa",
    description:
      "Slow-roasted lentil and winter carrot pudding cooked in pure cow ghee with rich mawa and almonds.",
    price: 190,
    isVeg: true,
    isChefSpecial: true,
    spiceLevel: "Sweet",
  },
  {
    id: "ds-4",
    category: "desserts",
    name: "Matka Kulfi with Falooda",
    description:
      "Traditional dense malai kulfi served in an earthen pot with rose syrup, sabja seeds, and vermicelli.",
    price: 175,
    isVeg: true,
    spiceLevel: "Sweet",
  },
];
