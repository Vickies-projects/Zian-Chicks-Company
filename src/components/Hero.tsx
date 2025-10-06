import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-farm.jpg";
import { Phone, Mail } from "lucide-react";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
      </div>
      
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-3xl text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Zian Chick's Company Limited
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-white/90">
            Quality Poultry Products from the Heart of Nyeri County
          </p>
          <p className="text-lg md:text-xl mb-8 text-white/80 max-w-2xl">
            Over 5 years of providing healthy chicks, fresh eggs, quality meat, and nutritious feeds to farmers and families across Kenya.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-8">
            <Button 
              size="lg" 
              variant="secondary"
              onClick={scrollToProducts}
              className="text-lg px-8"
            >
              View Products
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={scrollToContact}
              className="text-lg px-8 bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white"
            >
              Contact Us
            </Button>
          </div>

          <div className="flex flex-wrap gap-6 text-white/90">
            <a href="tel:0112243639" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Phone className="w-5 h-5" />
              <span>0112243639</span>
            </a>
            <a href="mailto:zianchickscompany@gmail.com" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Mail className="w-5 h-5" />
              <span>zianchickscompany@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
