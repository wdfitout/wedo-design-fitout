import Navbar from "./Componenets/Navbar";
import CallButton from "./Componenets/CallButton";
import WhatsAppButton from "./Componenets/WhatsAppButton";
import HeroSection from "./Componenets/HeroSection";
import AboutSection from "./Componenets/AboutSection";
import OurWork from "./Componenets/OurWork";
import Features from "./Componenets/Features";
import Services from "./Componenets/Services";
import AreasWeServe from "./Componenets/AreasWeServe";
import Blogs from "./Componenets/Blogs";
import Testimonials from "./Componenets/Testimonials";
import FAQ from "./Componenets/FAQ";
import ContactForm from "./Componenets/ContactForm";
import LocationMap from "./Componenets/LocationMap";
import Footer from "./Componenets/Footer";


export default function Home() {
  return (
    <>
      {/* Preload the AboutSection background — it's the LCP element on mobile */}
      <link
        rel="preload"
        as="image"
        href="/images/bg-sec-3-mobile.webp"
        media="(max-width: 639px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/images/bg-sec-3.webp"
        media="(min-width: 640px)"
        fetchPriority="high"
      />

    <main className="relative flex flex-col min-h-screen bg-[#121212]">
        <Navbar className="absolute top-0 z-10 w-screen" />
        <CallButton />
        <WhatsAppButton />
        <HeroSection />
        <AboutSection />
        <AreasWeServe />
        <OurWork />
        <Services />
        <Testimonials />
        
        
        <Features />
        
        
        <Blogs />
        
         <FAQ />
         <div className="bg-[#f5ede5]">
          <ContactForm />
          <LocationMap />
          <Footer />

         </div>

    </main>

    </>
  );
}