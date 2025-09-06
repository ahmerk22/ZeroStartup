import { Testimonial } from "@/types";

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "David C.",
    title: "Owner/ CEO",
    content: "Within minutes of the onboarding process, I was able to create a great, professional-looking WordPress website without the need to hire a developer. The AI generated website is beautiful and I can use Elementor, a tool I know and trust, to make stylistic changes.",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
  },
  {
    id: "2",
    name: "Rafaela K.",
    title: "Small Business Staff",
    content: "WebDash has the main features for a website to be build and the generation is very easy using AI. Our clients are loving and for us as a company is easy to implement.",
    imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
  },
  {
    id: "3",
    name: "Sharukesh B.",
    title: "Market Research Analyst",
    content: "The AI builder does everything for you. All you have to do is prompt. It also optimizes for SEO and has easy to use WordPress plugins. The best part is the price - which for most is really affordable.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
  },
  {
    id: "4",
    name: "Emily R.",
    title: "Small Business Staff",
    content: "You guys, no other platform on the market with similar products comes anywhere near WebDash. They combine AI capabilities, ease of use, and reliable hosting in a magical way.",
    imageUrl: "https://images.unsplash.com/photo-1494790108755-2616b332c108?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
  },
  {
    id: "5",
    name: "Ashot K.",
    title: "Full Stack Developer",
    content: "It has a clean interface and free magic speed optimization tool inbuilt. It helped a lot in ranking decently on google.",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
  },
  {
    id: "6",
    name: "Mark F.",
    title: "UX Designer",
    content: "I've heard about WebDash before but the true 'test time' started when I began using it. Absolutely the best and most reliable service, am very happy with WebDash! And the ease-of-use is simply off the charts!",
    imageUrl: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400",
  }
];

export default function TestimonialsSection() {
  // Duplicate testimonials for seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <h2 className="text-4xl font-bold text-center text-white mb-4">User Feedback</h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto">
          Hear from our amazing users and discover how WebDash has transformed their creative journeys.
        </p>
      </div>
      
      <div className="relative">
        <div className="testimonial-scroll flex space-x-6" style={{ width: "200%" }}>
          {duplicatedTestimonials.map((testimonial, index) => (
            <div 
              key={`${testimonial.id}-${index}`}
              className="flex-shrink-0 w-96 bg-card rounded-xl p-6 border border-border"
              data-testid={`testimonial-${testimonial.id}`}
            >
              <p className="text-white mb-4 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center space-x-3">
                <img 
                  src={testimonial.imageUrl} 
                  alt={`${testimonial.name} professional headshot`} 
                  className="w-12 h-12 rounded-full object-cover" 
                />
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-muted-foreground text-sm">{testimonial.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
