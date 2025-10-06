import { Card, CardContent } from "@/components/ui/card";
import { Shield, Award, Heart, TrendingUp } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Shield,
      title: "Quality Guarantee",
      description: "All our products are carefully selected and maintained to ensure the highest quality. We guarantee the health and vitality of our chicks, freshness of our eggs, and quality of our meat products.",
    },
    {
      icon: Award,
      title: "Quality First",
      description: "We prioritize the health and quality of our poultry products above all else. Every bird is raised with care and attention to detail.",
    },
    {
      icon: Heart,
      title: "Customer Focus",
      description: "Our customers' success is our success. We provide personalized service and support to ensure you get exactly what you need.",
    },
    {
      icon: TrendingUp,
      title: "Excellence",
      description: "We strive for excellence in everything we do, from breeding to customer service. Over 5 years of experience serving the community.",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Why Choose Zian Chick's Company?
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          We're committed to providing the best poultry products and services in Kenya
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Card key={index} className="bg-card shadow-[var(--shadow-soft)] border-border hover:shadow-[var(--shadow-elevated)] transition-all hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">{reason.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;