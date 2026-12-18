import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PopularDishes from "@/components/PopularDishes";
import MenuSection from "@/components/MenuSection";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import FoodGallery from "@/components/FoodGallery";
import ReviewsSection from "@/components/ReviewsSection";
import ContactLocation from "@/components/ContactLocation";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-cream overflow-x-hidden">
      <Header />
      <Hero />
      <PopularDishes />
      <MenuSection />
      <About />
      <WhyChooseUs />
      <FoodGallery />
      <ReviewsSection />
      <ContactLocation />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
