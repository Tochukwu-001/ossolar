
import About from "@/components/About";
import Contact from "@/components/Contact";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import WhatsAppButton from "@/components/WhatsappButton";
import WhyChooseUs from "@/components/Whychooseus";

export const metadata = {
  title: "OS. Solar Nigeria Limited | Solar Installation in Abuja & Kubwa",
  description:
    "OS. Solar Nigeria Limited — Abuja's most trusted solar energy installation company. Residential & commercial solar systems in Kubwa, FCT. Call 0803 591 5516.",
};

export default function Home() {
  return (
    <main className="bg-[#080e1a] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}