import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center space-x-2">
            <div className="text-2xl">🔥</div>
            <span className="text-xl font-bold text-white">WebDash</span>
          </div>
          
          {/* Desktop Navigation Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              <a 
                href="#" 
                className="nav-item text-white hover:text-primary transition-colors"
                data-testid="nav-product"
              >
                Product ▼
              </a>
              <a 
                href="#" 
                className="nav-item text-white hover:text-primary transition-colors"
                data-testid="nav-resources"
              >
                Resources ▼
              </a>
              <a 
                href="#" 
                className="nav-item text-white hover:text-primary transition-colors"
                data-testid="nav-features"
              >
                Features
              </a>
              <a 
                href="#" 
                className="nav-item text-white hover:text-primary transition-colors"
                data-testid="nav-pricing"
              >
                Pricing
              </a>
            </div>
            
            <div className="flex items-center space-x-4">
              <a 
                href="#" 
                className="text-white hover:text-primary transition-colors"
                data-testid="nav-dashboard"
              >
                My Dashboard
              </a>
              <Button 
                className="generate-btn px-6 py-2 rounded-lg text-white font-medium transition-all hover:shadow-lg"
                data-testid="nav-generate-cta"
              >
                Generate Your Website
              </Button>
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-toggle"
              className="text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border">
            <div className="flex flex-col space-y-4 pt-4">
              <a 
                href="#" 
                className="text-white hover:text-primary transition-colors"
                data-testid="mobile-nav-product"
              >
                Product
              </a>
              <a 
                href="#" 
                className="text-white hover:text-primary transition-colors"
                data-testid="mobile-nav-resources"
              >
                Resources
              </a>
              <a 
                href="#" 
                className="text-white hover:text-primary transition-colors"
                data-testid="mobile-nav-features"
              >
                Features
              </a>
              <a 
                href="#" 
                className="text-white hover:text-primary transition-colors"
                data-testid="mobile-nav-pricing"
              >
                Pricing
              </a>
              <a 
                href="#" 
                className="text-white hover:text-primary transition-colors"
                data-testid="mobile-nav-dashboard"
              >
                My Dashboard
              </a>
              <Button 
                className="generate-btn text-white font-medium w-full"
                data-testid="mobile-nav-generate-cta"
              >
                Generate Your Website
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
