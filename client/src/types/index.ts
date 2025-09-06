export interface WebsiteTemplate {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  content: string;
  imageUrl: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: 'monthly' | 'annually';
  additionalWebsitePrice?: number;
  features: string[];
  popular?: boolean;
  customPackage?: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}
