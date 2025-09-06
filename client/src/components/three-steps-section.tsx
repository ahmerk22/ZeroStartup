import { Lightbulb, Palette, Rocket } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Describe & let AI build",
    description: "Describe your website in a few words, and AI will generate a fully structured site in seconds - no coding or design skills needed.",
    icon: Lightbulb,
  },
  {
    id: 2,
    title: "Customize & personalize",
    description: "Simply chat with AI or use our drag-and-drop editor to adjust the design, personalize content, and fine-tune the layout in real-time.",
    icon: Palette,
  },
  {
    id: 3,
    title: "Review & publish",
    description: "Take a final look and launch - AI ensures mobile responsiveness and SEO optimization for you.",
    icon: Rocket,
  }
];

export default function ThreeStepsSection() {
  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">3 Simple Steps</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Just describe what you need, personalize your design, and publish a stunning, mobile-ready site with ease.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div 
              key={step.id}
              className="step-card text-center p-8 bg-card rounded-xl border border-border transition-colors duration-300 hover:border-primary"
              data-testid={`step-${step.id}`}
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                <step.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
