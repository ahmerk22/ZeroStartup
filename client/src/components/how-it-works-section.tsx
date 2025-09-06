import { Button } from "@/components/ui/button";

const steps = [
  "Tell us about your website idea",
  "Review and edit your website structure", 
  "Choose a theme and pick your brand colors",
  "Let AI bring your website to life"
];

export default function HowItWorksSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">How it Works</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Follow these simple steps to start creating your website:
            </p>
            
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div 
                  key={index}
                  className="flex items-start space-x-4"
                  data-testid={`how-it-works-step-${index + 1}`}
                >
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-white"><strong>{step}</strong></p>
                </div>
              ))}
            </div>
            
            <Button 
              className="mt-8 generate-btn px-8 py-3 rounded-lg text-white font-semibold hover:shadow-lg transition-all"
              data-testid="try-now-button"
            >
              Try Now for Free
            </Button>
          </div>
          
          <div className="space-y-6">
            <div className="bg-card rounded-xl p-6 border border-border">
              <img 
                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Domain selection interface" 
                className="w-full h-32 object-cover rounded-lg" 
              />
            </div>
            <div className="bg-card rounded-xl p-6 border border-border">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Website building process" 
                className="w-full h-32 object-cover rounded-lg" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
