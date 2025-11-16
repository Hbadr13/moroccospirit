import Deals from "@/components/Deals";
import Destinations from "@/components/Destinations";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TravelTips from "@/components/TravelTips";
import Trending from "@/components/Trending";
import WhyChoose from "@/components/WhyChoose";

export default function Home() {
  return (
    <main className="min-h-screen   bg-white">
      <Header />
      <Hero />
      <Destinations />
      <Trending />
      <TravelTips />
      <WhyChoose />



      <Deals />
      <Footer />
    </main>
  );
}