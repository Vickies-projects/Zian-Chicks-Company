import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart } from "lucide-react";

const About = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-foreground">
            About Zian Chick's Company
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
            Founded with a simple mission: to provide the highest quality poultry products to farmers and families across Nyeri County and beyond. What started as a small family farm has grown into a trusted name in the poultry industry.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="bg-card shadow-[var(--shadow-soft)] border-border hover:shadow-[var(--shadow-elevated)] transition-shadow">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To provide high-quality, healthy poultry products while supporting local farmers and communities through sustainable farming practices and exceptional customer service.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card shadow-[var(--shadow-soft)] border-border hover:shadow-[var(--shadow-elevated)] transition-shadow">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To become the leading poultry products supplier in Kenya, known for our commitment to quality, innovation, and sustainable farming practices that benefit both our customers and the environment.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-br from-primary to-primary/90 text-white shadow-[var(--shadow-elevated)]">
            <CardContent className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4">Our Values</h3>
                  <div className="grid sm:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2 text-secondary">Quality First</h4>
                      <p className="text-white/90 text-sm">We prioritize the health and quality of our poultry products above all else.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-secondary">Customer Focus</h4>
                      <p className="text-white/90 text-sm">Our customers' success is our success. We provide personalized service and support.</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-secondary">Excellence</h4>
                      <p className="text-white/90 text-sm">We strive for excellence in everything we do, from breeding to customer service.</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
