import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Steps from "@/components/Steps";
import Restaurants from "@/components/Restaurants";
import WhyChooseUs from "@/components/WhyChooseUs";
import Promotion from "@/components/Promotion";
import Testimonials from "@/components/Testimonials";
import PopularDishes from "@/components/PopularDishes";
import AppOrder from "@/components/AppOrder";
import PartnerNewsletter from "@/components/PartnerNewsletter";
import LatestPosts from "@/components/LatestPosts";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Steps />
        <Restaurants />
        <WhyChooseUs />
        <Promotion />
        <Testimonials />
        <PopularDishes />
        <AppOrder />
        <PartnerNewsletter />
        <LatestPosts />
      </main>
      <Footer />
    </>
  );
}

