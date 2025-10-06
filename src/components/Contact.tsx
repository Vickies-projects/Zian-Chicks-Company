import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Truck } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Get in Touch
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          We're here to serve you. Reach out for orders, inquiries, or to learn more about our products.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="bg-card shadow-[var(--shadow-soft)] border-border hover:shadow-[var(--shadow-elevated)] transition-all">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Location</h3>
              <p className="text-sm text-muted-foreground">
                Nyeri County<br />
                Tetu Ward<br />
                Kangaita Center
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card shadow-[var(--shadow-soft)] border-border hover:shadow-[var(--shadow-elevated)] transition-all">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Phone</h3>
              <p className="text-sm text-muted-foreground">
                <a href="tel:0112243639" className="hover:text-primary transition-colors">
                  0112243639
                </a>
                <br />
                <a href="tel:0750537274" className="hover:text-primary transition-colors">
                  0750537274
                </a>
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card shadow-[var(--shadow-soft)] border-border hover:shadow-[var(--shadow-elevated)] transition-all">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Email</h3>
              <p className="text-sm text-muted-foreground">
                <a href="mailto:zianchickscompany@gmail.com" className="hover:text-primary transition-colors break-all">
                  zianchickscompany@gmail.com
                </a>
                <br />
                <a href="mailto:keeganwachira@gmail.com" className="hover:text-primary transition-colors break-all">
                  keeganwachira@gmail.com
                </a>
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card shadow-[var(--shadow-soft)] border-border hover:shadow-[var(--shadow-elevated)] transition-all">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Delivery</h3>
              <p className="text-sm text-muted-foreground">
                Countrywide delivery<br />
                available for all<br />
                our products
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-br from-primary to-primary/90 text-white shadow-[var(--shadow-elevated)] max-w-3xl mx-auto">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Order?</h3>
            <p className="mb-6 text-white/90">
              Contact us today to place your order or learn more about our products and services. We're committed to providing you with the best quality poultry products in Kenya.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="tel:0750537274"
                className="inline-flex items-center gap-2 bg-secondary text-foreground px-6 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a 
                href="mailto:keeganwachira@gmail.com"
                className="inline-flex items-center gap-2 bg-white/20 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/30 transition-colors"
              >
                <Mail className="w-5 h-5" />
                Send Email
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Contact;
