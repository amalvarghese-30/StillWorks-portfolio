import { useEffect, lazy, Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { SEO } from "@/components/SEO";
import { OrganizationSchema, ServiceSchema } from "@/components/JSONLD";

const ScrollProgress = lazy(() => import("@/components/ScrollProgress"));
const Marquee = lazy(() => import("@/components/Marquee"));
const Portfolio = lazy(() => import("@/components/Portfolio"));
const About = lazy(() => import("@/components/About"));
const Services = lazy(() => import("@/components/Services"));
const ClientLogos = lazy(() => import("@/components/ClientLogos"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));

const Index = () => {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
        <SEO
          description="Stillworks builds automation-powered websites that increase conversions and reduce manual work. Web development, marketing automation, and custom digital systems."
        />
        <OrganizationSchema />
        <ServiceSchema />
        <Suspense fallback={null}>
          <ScrollProgress />
        </Suspense>
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={null}>
            <Marquee />
            <Portfolio />
            <About />
            <Services />
            <ClientLogos />
            <Testimonials />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
  );
};

export default Index;
