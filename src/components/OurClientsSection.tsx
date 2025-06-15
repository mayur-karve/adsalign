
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
    <section id="clients" className="py-32 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 relative overflow-hidden">
      {/* Enhanced background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-r from-purple-200/10 to-pink-200/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-blue-200/10 to-purple-200/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-indigo-100/20 to-purple-100/20 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Premium Section Header */}
        <div className="text-center mb-24 animate-fade-in-up">
          <div className="inline-flex items-center px-6 py-3 bg-white/90 backdrop-blur-md rounded-full border border-purple-100/50 shadow-lg mb-8">
            <Star className="w-5 h-5 text-purple-600 mr-3" />
            <span className="text-sm font-semibold text-purple-700 tracking-wide">CLIENT SUCCESS STORIES</span>
          </div>
          
          <h2 className="text-6xl md:text-7xl font-black mb-8 leading-tight tracking-tight">
            What Our <span className="text-gradient">Clients</span> Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            Real businesses achieving extraordinary growth with our performance marketing expertise
          </p>
        </div>

        {/* Premium Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-28">
          {clientStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-10 text-center border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-700 group-hover:-translate-y-3">
                  {/* Enhanced gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className={`relative w-20 h-20 bg-gradient-to-r ${stat.color} rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-xl`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  
                  <div className="relative">
                    <div className="text-4xl lg:text-5xl font-black text-gradient mb-4 tracking-tight">{stat.number}</div>
                    <div className="text-sm font-semibold text-gray-600 leading-tight tracking-wide uppercase">{stat.label}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Premium Testimonials with Enhanced Design */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Premium card with sophisticated design */}
              <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl p-10 border border-white/60 shadow-2xl hover:shadow-3xl transition-all duration-700 group-hover:-translate-y-4 overflow-hidden h-full flex flex-col min-h-[520px]">
                {/* Animated gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50/30 via-transparent to-pink-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                {/* Enhanced header with floating quote icon */}
                <div className="relative mb-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                        <Quote className="w-7 h-7 text-white" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-pulse"></div>
                    </div>
                    
                    {/* Enhanced rating stars */}
                    <div className="flex items-center space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star 
                          key={i} 
                          className="w-5 h-5 fill-yellow-400 text-yellow-400 drop-shadow-sm" 
                        />
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Premium quote with enhanced typography */}
                <div className="relative flex-grow mb-8">
                  <blockquote className="text-gray-700 text-lg leading-relaxed font-medium italic relative">
                    <span className="text-6xl text-purple-200 absolute -top-4 -left-2 font-serif leading-none">"</span>
                    <span className="relative z-10 block pt-2">
                      {testimonial.quote}
                    </span>
                    <span className="text-6xl text-purple-200 absolute -bottom-8 -right-2 font-serif leading-none">"</span>
                  </blockquote>
                </div>
                
                {/* Premium results badge */}
                <div className="relative mb-8 text-center">
                  <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500/15 to-pink-500/15 rounded-2xl border border-purple-200/50 backdrop-blur-sm shadow-lg">
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3 animate-pulse"></div>
                    <span className="text-base font-bold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text tracking-wide">
                      {testimonial.result}
                    </span>
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full ml-3 animate-pulse"></div>
                  </div>
                </div>
                
                {/* Enhanced author section */}
                <div className="relative flex items-center space-x-5 pt-6 border-t border-gray-100/80 mt-auto">
                  <div className="relative flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden ring-4 ring-white shadow-xl group-hover:ring-purple-100 transition-all duration-500">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.author}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          console.log(`Failed to load image for ${testimonial.author}: ${testimonial.image}`);
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.author)}&background=6366f1&color=fff&size=64`;
                        }}
                      />
                    </div>
                    {/* Status indicator */}
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-3 border-white shadow-lg">
                      <div className="w-2 h-2 bg-white rounded-full mx-auto mt-1"></div>
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-gray-900 text-xl truncate tracking-tight">
                      {testimonial.author}
                    </div>
                    <div className="text-gray-500 text-base truncate font-medium tracking-wide">
                      {testimonial.company}
                    </div>
                  </div>
                  
                  {/* Verified badge */}
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced CTA section */}
        <div className="text-center mt-20 animate-fade-in-up" style={{ animationDelay: '1s' }}>
          <div className="inline-flex items-center space-x-4 px-10 py-5 bg-white/90 backdrop-blur-md rounded-full border border-purple-100/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
            <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
            <span className="text-xl font-bold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text tracking-wide">
              Ready to join our success stories?
            </span>
            <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurClientsSection;
