import Navbar from "@/components/sections/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Hero from "@/components/sections/Hero";
import Partners from "@/components/sections/Partners";
import FreedomToGrow from "@/components/sections/FreedomToGrow";
import Products from "@/components/sections/Products";
import FourReasons from "@/components/sections/FourReasons";
import Capabilities from "@/components/sections/Capabilities";
import BusinessManagement from "@/components/sections/BusinessManagement";
import TargetAudiences from "@/components/sections/TargetAudiences";
import ContactForm from "@/components/sections/ContactForm";
import Footer from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <main className="relative">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Partners />
      <FreedomToGrow />
      <Products />
      <FourReasons />
      <Capabilities />
      <BusinessManagement />
      <TargetAudiences />
      <ContactForm />
      <Footer />
    </main>
  );
}
