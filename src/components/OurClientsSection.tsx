import { Star, TrendingUp, Award, Zap, Quote } from 'lucide-react';

const clientStats = [
  {
    icon: TrendingUp,
    number: "₹1CR+",
    label: "Monthly Sales Managed",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Star,
    number: "5X",
    label: "Average ROAS Achieved",
    color: "from-blue-500 to-purple-500"
  },
  {
    icon: Award,
    number: "50+",
    label: "Successful Campaigns",
    color: "from-pink-500 to-orange-500"
  },
  {
    icon: Zap,
    number: "98%",
    label: "Client Retention Rate",
    color: "from-green-500 to-blue-500"
  }
];

const testimonials = [
  {
    quote: "AdsAlign.io transformed our toy business from startup to ₹1CR+ in sales. Their strategic approach and execution are unmatched.",
    author: "Priya Sharma",
    company: "ToyLand India",
    rating: 5,
    result: "₹1CR+ Sales Generated",
    image: "/lovable-uploads/25e0aa16-ef14-4bfa-95a7-e7b71c7d782a.png"
  },
  {
    quote: "We scaled our daily ad spend to ₹1L while doubling our ROAS. The team acts like true growth partners.",
    author: "Rajesh Kumar",
    company: "EduTech Solutions",
    rating: 5,
    result: "2X ROAS Improvement",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    quote: "Professional, transparent, and results-driven. They don't just run ads—they build sustainable growth strategies.",
    author: "Anita Patel",
    company: "Fashion Forward",
    rating: 5,
    result: "300% Growth in 6 Months",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
  }
];

const OurClientsSection = () => {
  return (
    <section id="clients" className="py-24 bg-gradient-to-br from-gray-50 via-white to-purple-50/30 relative overflow-hidden">
      {/* Sophisticated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-200/20 to-pink-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Premium Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-purple-100 mb-6">
            <Star className="w-4 h-4 text-purple-600 mr-2" />
            <span className="text-sm font-medium text-purple-700">Client Success Stories</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
            What Our <span className="text-gradient">Clients</span> Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Real businesses achieving extraordinary growth with our performance marketing expertise
          </p>
        </div>

        {/* Premium Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {clientStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 text-center border border-white/50 shadow-lg hover:shadow-xl transition-all duration-700 group-hover:-translate-y-2">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className={`relative w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="relative">
                    <div className="text-3xl lg:text-4xl font-black text-gradient mb-3">{stat.number}</div>
                    <div className="text-sm font-medium text-gray-600 leading-tight">{stat.label}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Premium Testimonials with Improved Text Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Premium card with better text structure */}
              <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-700 group-hover:-translate-y-3 overflow-hidden h-full flex flex-col min-h-[420px]">
                {/* Animated gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 via-transparent to-pink-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                {/* Header section with quote icon and rating */}
                <div className="relative mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      <Quote className="w-5 h-5 text-white" />
                    </div>
                    
                    {/* Rating stars - moved to top right */}
                    <div className="flex items-center space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Quote text with improved typography and spacing */}
                <div className="relative flex-grow mb-6">
                  <blockquote className="text-gray-700 text-base leading-relaxed font-medium italic">
                    "{testimonial.quote}"
                  </blockquote>
                </div>
                
                {/* Results badge - centered and prominent */}
                <div className="relative mb-6 text-center">
                  <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full border border-purple-100">
                    <span className="text-sm font-bold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
                      {testimonial.result}
                    </span>
                  </div>
                </div>
                
                {/* Author section with improved layout */}
                <div className="relative flex items-center space-x-4 pt-4 border-t border-gray-100 mt-auto">
                  <div className="relative flex-shrink-0">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-xl object-cover ring-2 ring-white shadow-md group-hover:ring-purple-100 transition-all duration-500"
                      onError={(e) => {
                        console.log(`Failed to load image for ${testimonial.author}: ${testimonial.image}`);
                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.author)}&background=6366f1&color=fff&size=48`;
                      }}
                    />
                    <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-white">
                      <div className="w-1.5 h-1.5 bg-white rounded-full mx-auto mt-0.5"></div>
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 text-base truncate">{testimonial.author}</div>
                    <div className="text-gray-600 text-sm truncate">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Premium CTA section */}
        <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: '1s' }}>
          <div className="inline-flex items-center space-x-3 px-8 py-4 bg-white/80 backdrop-blur-sm rounded-full border border-purple-100 shadow-lg">
            <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
            <span className="text-lg font-semibold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
              Ready to join our success stories?
            </span>
            <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurClientsSection;
