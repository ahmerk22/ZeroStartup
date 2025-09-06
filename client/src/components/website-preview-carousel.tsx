import { WebsiteTemplate } from "@/types";

const websiteTemplates: WebsiteTemplate[] = [
  {
    id: "educational",
    title: "Educational Platform",
    description: "Complete learning management system with course enrollment and progress tracking.",
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "Education"
  },
  {
    id: "floral",
    title: "Floral Services", 
    description: "Beautiful portfolio showcase with online booking and custom arrangement requests.",
    imageUrl: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "Services"
  },
  {
    id: "business",
    title: "Business Consulting",
    description: "Professional consulting site with client portal and growth analytics dashboard.",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "Business"
  },
  {
    id: "photography",
    title: "Photography Studio",
    description: "Stunning portfolio gallery with client booking system and package pricing.",
    imageUrl: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "Creative"
  },
  {
    id: "ecommerce",
    title: "E-commerce Store",
    description: "Full-featured online store with inventory management and payment processing.",
    imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "E-commerce"
  },
  {
    id: "construction",
    title: "Construction Company",
    description: "Professional construction site with project showcase and quote request system.",
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    category: "Construction"
  }
];

export default function WebsitePreviewCarousel() {
  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-3xl font-bold text-center text-white mb-4">See What AI Can Create</h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto">
          From educational platforms to e-commerce stores, our AI generates beautiful, functional websites across all industries.
        </p>
      </div>
      
      <div className="flex space-x-6 overflow-x-auto pb-6 px-6">
        {websiteTemplates.map((template) => (
          <div 
            key={template.id}
            className="website-preview flex-shrink-0 w-80 bg-card rounded-xl overflow-hidden border border-border transition-transform duration-300 hover:scale-105"
            data-testid={`template-${template.id}`}
          >
            <img 
              src={template.imageUrl} 
              alt={`${template.title} preview`}
              className="w-full h-48 object-cover" 
            />
            <div className="p-6">
              <h3 className="font-semibold text-white mb-2">{template.title}</h3>
              <p className="text-muted-foreground text-sm">{template.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
