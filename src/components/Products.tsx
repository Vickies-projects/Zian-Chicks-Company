import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bird, Egg, Drumstick, Wheat } from "lucide-react";
import dayOldChicks from "@/assets/day-old-chicks.jpg";
import weekOldChicks from "@/assets/week-old-chicks.jpg";
import chickenMeat from "@/assets/chicken-meat.jpg";

const Products = () => {
  const products = {
    chicks: [
      { name: "Broiler Chicks", desc: "Fast-growing broiler chicks for meat production", price: "100 KSh", age: "Day-old" },
      { name: "Layer Chicks", desc: "High-quality layer chicks for egg production", price: "70 KSh", age: "Day-old" },
      { name: "Dual Purpose Chicks", desc: "Versatile chicks for both eggs and meat", price: "80 KSh", age: "Day-old" },
      { name: "One Week Old Broilers", desc: "Stronger broiler chicks ready to thrive", price: "130 KSh", age: "1 week" },
      { name: "One Week Old Layers", desc: "Established layer chicks", price: "150 KSh", age: "1 week" },
      { name: "One Week Old Dual Purpose", desc: "Hardy dual-purpose chicks", price: "150 KSh", age: "1 week" },
    ],
    meat: [
      { name: "Full Chicken", desc: "Whole dressed chicken, ready to cook", price: "600 KSh" },
      { name: "Chicken Breast", desc: "Premium chicken breast meat", price: "300 KSh" },
      { name: "Chicken Thighs", desc: "Tender chicken thighs", price: "100 KSh", unit: "per piece" },
      { name: "Chicken Wings", desc: "Fresh chicken wings", price: "50 KSh", unit: "per piece" },
    ],
    feeds: [
      { name: "Chick Starter Feed", desc: "Nutritious starter feed for chicks", price: "100 KSh", unit: "per KG" },
    ],
  };

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Our Products & Services
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          Quality poultry products bred with care and raised with excellence
        </p>

        {/* Chicks Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Bird className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-3xl font-bold text-foreground">Day-Old & Week-Old Chicks</h3>
          </div>
          
          {/* Day-Old Chicks Image */}
          <div className="mb-8 rounded-xl overflow-hidden shadow-[var(--shadow-elevated)]">
            <img 
              src={dayOldChicks} 
              alt="Healthy day-old chicks at Zian Chick's Company" 
              className="w-full h-64 object-cover"
            />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {products.chicks.slice(0, 3).map((product, index) => (
              <Card key={index} className="bg-card shadow-[var(--shadow-soft)] border-border hover:shadow-[var(--shadow-elevated)] transition-all hover:-translate-y-1">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl text-foreground">{product.name}</CardTitle>
                    <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20">
                      {product.age}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{product.desc}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary">{product.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Week-Old Chicks Image */}
          <div className="mb-8 rounded-xl overflow-hidden shadow-[var(--shadow-elevated)]">
            <img 
              src={weekOldChicks} 
              alt="One week old chicks at Zian Chick's Company" 
              className="w-full h-64 object-cover"
            />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.chicks.slice(3).map((product, index) => (
              <Card key={index} className="bg-card shadow-[var(--shadow-soft)] border-border hover:shadow-[var(--shadow-elevated)] transition-all hover:-translate-y-1">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl text-foreground">{product.name}</CardTitle>
                    <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20">
                      {product.age}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{product.desc}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary">{product.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Meat Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
              <Drumstick className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-3xl font-bold text-foreground">Premium Chicken Meat</h3>
          </div>
          
          {/* Premium Chicken Meat Image */}
          <div className="mb-8 rounded-xl overflow-hidden shadow-[var(--shadow-elevated)]">
            <img 
              src={chickenMeat} 
              alt="Premium quality chicken meat from Zian Chick's Company" 
              className="w-full h-64 object-cover"
            />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.meat.map((product, index) => (
              <Card key={index} className="bg-card shadow-[var(--shadow-soft)] border-border hover:shadow-[var(--shadow-elevated)] transition-all hover:-translate-y-1">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">{product.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{product.desc}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-secondary">{product.price}</p>
                  {product.unit && <p className="text-xs text-muted-foreground mt-1">{product.unit}</p>}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Incubation Service */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
              <Egg className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-3xl font-bold text-foreground">Egg Incubation Service</h3>
          </div>
          <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20 shadow-[var(--shadow-soft)]">
            <CardContent className="p-8">
              <p className="text-lg text-foreground mb-4">
                Professional egg incubation using our best quality machines to provide healthy chicks.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>Bring your fertilized eggs for professional incubation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>21-day incubation period with optimal conditions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">✓</span>
                  <span>High-quality incubation equipment ensuring healthy chick development</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Feeds Section */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Wheat className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-3xl font-bold text-foreground">Quality Starter Feeds</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl">
            {products.feeds.map((product, index) => (
              <Card key={index} className="bg-card shadow-[var(--shadow-soft)] border-border hover:shadow-[var(--shadow-elevated)] transition-all hover:-translate-y-1">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">{product.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{product.desc}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary">{product.price}</p>
                  <p className="text-xs text-muted-foreground mt-1">{product.unit}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
