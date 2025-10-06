import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/Contact";
import FeedbackForm from "@/components/FeedbackForm";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Products />
      <WhyChooseUs />
      <Contact />
      
      <section className="py-16 px-4 bg-muted/50">
        <div className="container">
          <FeedbackForm />
        </div>
      </section>
      
      <footer className="bg-primary text-white py-6">
        <div className="container px-4 text-center">
          <p className="text-sm text-white/80">
            © 2025 Zian Chick's Company Limited. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
