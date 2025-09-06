import { BarChart3, Zap, Smartphone, ShoppingBag } from "lucide-react";
import { Feature } from "@/types";

const features: Feature[] = [
  {
    id: "analytics",
    title: "Analytics & SEO",
    description: "Track insights, improve your strategies, and grow your online presence.",
    icon: BarChart3,
  },
  {
    id: "speed",
    title: "90+ Page Speed",
    description: "For fast loading capabilities, we've implemented a booster that ensures 90+ page speed.",
    icon: Zap,
  },
  {
    id: "mobile",
    title: "Mobile Optimization",
    description: "Fully responsive, mobile friendly websites designed for a seamless experience.",
    icon: Smartphone,
  },
  {
    id: "ecommerce",
    title: "Ecommerce Functionality",
    description: "Create any type of online store in seconds and boost your sales effortlessly.",
    icon: ShoppingBag,
  }
];

export default function FeaturesGrid() {
  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="text-center"
              data-testid={`feature-${feature.id}`}
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
