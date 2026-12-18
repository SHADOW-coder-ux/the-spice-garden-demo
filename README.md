# The Spice Garden — Reusable Restaurant Website Demo

A modern, mobile-responsive Indian restaurant website demo built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, adapted from the MIT-licensed `arnobt78/Restaurant-Landing-Page-1--NextJS-Frontend` starter repository.

> **Demo Notice:** All business details (phone numbers, WhatsApp number, Sindhu Bhavan Road address, and sample guest testimonials) are clearly marked demo placeholders intended for presenting to prospective restaurant owners in Ahmedabad, Gujarat.

---

## Quick Customization for Any Restaurant Client

Most restaurant-specific details live in four clean data files under `data/`:

1. **`data/restaurantConfig.ts`**
   - Brand name, tagline, cuisine badge, hero introduction
   - Placeholder phone & WhatsApp number (`whatsappNumber` in digits with country code, e.g. `9198XXXXXXXX`)
   - Address, Ahmedabad coordinates, Google Maps embed & direct link
   - Opening hours, social media links, and SEO metadata
2. **`data/menu.ts`**
   - `popularDishes`: 6–8 featured dish cards with prices in `₹`, images, and veg indicators
   - `menuCategories` & `completeMenuItems`: Full menu organized into **Starters**, **Main Course**, **Gujarati Specials**, **Breads**, **Rice and Biryani**, **Beverages**, and **Desserts**
3. **`data/gallery.ts`**
   - Food & dining ambience gallery cards (`public/images/*.jpg`)
4. **`data/testimonials.ts`**
   - `whyChooseUsItems` and `demoTestimonials`

Replace images inside `public/images/` to swap food photography for any client.

---

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build and verify production output:

```bash
npm run lint
npm run build
npm run start
```

---

## License

Base template code licensed under the **MIT License** (see `LICENSE`).
