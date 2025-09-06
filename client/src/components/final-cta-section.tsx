import { Button } from "@/components/ui/button";

export default function FinalCTASection() {
  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-accent/80"></div>
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Start Generating for Free</h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Transform your ideas into beautiful websites that don't just look good but convert.
        </p>
        
        <Button 
          className="bg-white text-primary px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all hover:shadow-xl"
          data-testid="final-cta-generate"
        >
          Generate AI Site
        </Button>
      </div>
    </section>
  );
}
