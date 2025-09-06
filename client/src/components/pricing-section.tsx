import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { PricingPlan } from "@/types";

const pricingPlans: PricingPlan[] = [
  {
    id: "business",
    name: "Business",
    price: 15,
    period: "monthly",
    additionalWebsitePrice: 18,
    features: [
      "Add your own Domain",
      "Access WordPress Dashboard", 
      "10K Monthly Visitors",
      "99.99% Uptime Guaranteed",
      "Elementor AI Assistant",
      "E-commerce Functionality",
      "Free SSL Certificate",
      "2 Site Regenerations",
      "Search Engine Optimization",
      "Drag & Drop Editor",
      "Full Ability to Edit & Publish Site"
    ]
  },
  {
    id: "agency",
    name: "Agency",
    price: 37,
    period: "monthly",
    additionalWebsitePrice: 15,
    popular: true,
    features: [
      "everything in Business and:",
      "3 Live Websites Included",
      "50K Monthly Visitors", 
      "3 Workspaces",
      "Invite 3 Collaborators",
      "Unlimited AI Image Generation",
      "10 Site Regenerations",
      "Priority Support",
      "10x Faster Load Speeds"
    ]
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 60,
    period: "monthly",
    additionalWebsitePrice: 12,
    features: [
      "everything in Agency and:",
      "5 Live Websites Included",
      "100K Monthly Visitors",
      "Unlimited Collaborators",
      "Unlimited Workspaces", 
      "30 Site Regenerations",
      "VIP 1-on-1 Support"
    ]
  },
  {
    id: "custom",
    name: "Custom Website Package",
    price: 3000,
    period: "monthly",
    customPackage: true,
    features: ["Talk to Sales for details"]
  }
];

export default function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Get Started for Free</h2>
          <p className="text-muted-foreground text-lg mb-8">One AI platform to build, host and scale your website.</p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4 mb-2">
            <span className="text-white">Cancel anytime</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-white">No hidden fees</span>
          </div>
          
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className="text-white">Monthly</span>
            <div className="relative">
              <input 
                type="checkbox" 
                className="sr-only" 
                id="pricing-toggle"
                checked={isAnnual}
                onChange={(e) => setIsAnnual(e.target.checked)}
                data-testid="pricing-toggle"
              />
              <label 
                htmlFor="pricing-toggle" 
                className="flex items-center cursor-pointer"
              >
                <div className="w-12 h-6 bg-muted rounded-full shadow-inner relative">
                  <div 
                    className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 absolute top-1 ${
                      isAnnual ? 'translate-x-7' : 'translate-x-1'
                    }`}
                  />
                </div>
              </label>
            </div>
            <span className="text-white">Annually</span>
            <span className="text-primary text-sm font-semibold">Save 25%</span>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricingPlans.map((plan) => (
            <div 
              key={plan.id}
              className={`bg-card rounded-xl p-6 border ${
                plan.popular ? 'border-2 border-primary relative' : 'border-border'
              }`}
              data-testid={`pricing-plan-${plan.id}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">Popular</span>
                </div>
              )}
              
              <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
              
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">
                  ${isAnnual && !plan.customPackage ? Math.round(plan.price * 0.75) : plan.price}
                </span>
                <span className="text-muted-foreground">
                  {plan.customPackage ? " one time payment" : "/per month"}
                </span>
                {plan.additionalWebsitePrice && (
                  <p className="text-muted-foreground text-sm mt-1">
                    ${plan.additionalWebsitePrice} per additional website
                  </p>
                )}
                {plan.customPackage && (
                  <p className="text-muted-foreground text-sm mt-1">+$40 /per month</p>
                )}
              </div>
              
              <Button 
                className={`w-full py-3 rounded-lg font-semibold mb-6 transition-all ${
                  plan.customPackage 
                    ? 'bg-muted hover:bg-muted/80 text-white' 
                    : 'generate-btn text-white hover:shadow-lg'
                }`}
                data-testid={`pricing-cta-${plan.id}`}
              >
                {plan.customPackage ? "Talk to Sales" : "Get Started for Free"}
              </Button>
              
              {plan.customPackage ? (
                <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200" 
                  alt="Professional web development team collaboration" 
                  className="w-full h-32 object-cover rounded-lg" 
                />
              ) : (
                <>
                  {plan.features[0]?.startsWith("everything") && (
                    <p className="text-primary font-semibold mb-4 text-sm">{plan.features[0]}</p>
                  )}
                  <ul className="space-y-3 text-sm">
                    {plan.features.slice(plan.features[0]?.startsWith("everything") ? 1 : 0).map((feature, index) => (
                      <li key={index} className="flex items-center text-white">
                        <Check className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
