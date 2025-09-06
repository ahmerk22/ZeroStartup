import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ } from "@/types";

const faqs: FAQ[] = [
  {
    id: "what-is-ai-generator",
    question: "What is an AI Website Generator?",
    answer: "An AI Website Generator is a tool that uses artificial intelligence to automatically create websites based on your description and requirements. It analyzes your input and generates a complete website with content, design, and functionality in seconds."
  },
  {
    id: "creation-time",
    question: "How long does it take to create a website with AI?",
    answer: "With WebDash, you can create a complete website in just 30 seconds! Our AI processes your requirements and generates a fully functional website almost instantly, though you can take additional time to customize it to your preferences."
  },
  {
    id: "how-to-use",
    question: "How to use AI to build a website?",
    answer: "Simply describe your website idea in our input field, review the AI-generated structure, choose your theme and colors, and let our AI bring your website to life. No coding or technical skills required!"
  },
  {
    id: "why-best",
    question: "Why is WebDash's AI Builder the best?",
    answer: "WebDash combines speed, quality, and ease of use. Our AI generates WordPress-compatible sites with Elementor support, ensures 90+ page speed scores, includes SEO optimization, and offers extensive customization options - all at an affordable price."
  },
  {
    id: "customization",
    question: "Can I customize my website created with WebDash's AI Website Builder?",
    answer: "Absolutely! You can chat with our AI to make changes, use our drag-and-drop editor, or utilize Elementor for advanced customizations. You have full control over your website's design and content."
  },
  {
    id: "is-free",
    question: "Is WebDash AI Website Builder free?",
    answer: "WebDash offers a free trial to get started. Our paid plans begin at $15/month and include hosting, SSL certificates, and ongoing support. You can cancel anytime with no hidden fees."
  },
  {
    id: "hosting-included",
    question: "Is hosting included with the AI Website Builder?",
    answer: "Yes! All our plans include reliable hosting with 99.99% uptime guarantee, free SSL certificates, and fast loading speeds. No need to worry about separate hosting arrangements."
  },
  {
    id: "custom-domain",
    question: "Can I use my own domain with WebDash?",
    answer: "Yes, you can connect your own custom domain to your WebDash-generated website. This feature is included in all our paid plans."
  },
  {
    id: "ecommerce-support",
    question: "Can I create an ecommerce website with WebDash?",
    answer: "Definitely! WebDash can generate fully functional e-commerce websites with product catalogs, shopping carts, payment processing, and inventory management - all set up automatically by our AI."
  }
];

export default function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<string>("");

  const toggleFAQ = (faqId: string) => {
    setOpenFAQ(openFAQ === faqId ? "" : faqId);
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">FAQs That Matter</h2>
          <p className="text-muted-foreground text-lg">
            Find answers to common questions and learn how to make the most of our platform. We're here to help!
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div 
              key={faq.id}
              className="bg-card rounded-xl border border-border overflow-hidden"
              data-testid={`faq-${faq.id}`}
            >
              <button 
                className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/20 transition-colors"
                onClick={() => toggleFAQ(faq.id)}
                data-testid={`faq-toggle-${faq.id}`}
              >
                <span className="font-semibold text-white pr-4">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-muted-foreground transition-transform duration-200 flex-shrink-0 ${
                    openFAQ === faq.id ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFAQ === faq.id && (
                <div className="px-6 pb-6">
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
