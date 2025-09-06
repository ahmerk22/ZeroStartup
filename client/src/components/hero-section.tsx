import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export default function HeroSection() {
  const [websiteIdea, setWebsiteIdea] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!websiteIdea.trim()) {
      toast({
        title: "Please describe your website idea",
        description: "Enter a description of the website you'd like to create",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsGenerating(false);
      toast({
        title: "Website generation started!",
        description: "Your AI-powered website is being created...",
      });
    }, 2000);
  };

  return (
    <section className="hero-gradient min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Trust Badge */}
        <div className="trust-badge inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm mb-8">
          <span className="text-primary">🔥</span>
          <span className="text-muted-foreground">Trusted by 1000s of Businesses</span>
        </div>
        
        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Generate Your Dream<br />
          <span className="text-muted-foreground">Website in 30 Seconds</span>
        </h1>
        
        {/* Subheading */}
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Build an entire website for your business or online store in seconds. No slow developers. No annoying DIY website builders.
        </p>
        
        {/* Input and Generate Button */}
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleGenerate} className="flex flex-col md:flex-row gap-4 md:gap-0">
            <Input
              type="text"
              placeholder="Construction company website"
              value={websiteIdea}
              onChange={(e) => setWebsiteIdea(e.target.value)}
              className="flex-1 px-6 py-4 text-lg bg-white rounded-l-lg md:rounded-r-none rounded-r-lg border-none outline-none text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-primary"
              data-testid="website-idea-input"
            />
            <Button
              type="submit"
              disabled={isGenerating}
              className="generate-btn px-8 py-4 text-lg font-semibold text-white rounded-r-lg md:rounded-l-none rounded-l-lg hover:shadow-xl transition-all disabled:opacity-50"
              data-testid="generate-button"
            >
              {isGenerating ? "Generating..." : "Generate"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
