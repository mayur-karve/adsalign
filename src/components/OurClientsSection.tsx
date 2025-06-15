
import { Star, TrendingUp, Award, Zap } from 'lucide-react';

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
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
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
    <section id="clients" className="py-20 bg-gradient-to-br from-white to-gray-50 overflow-hidden relative">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-5 blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-5 blur-xl animate-float-slow"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Our <span className="text-gradient">Clients</span> Love Results
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real businesses, real growth, real testimonials. See how we've helped brands scale their success.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {clientStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100 group-hover:-translate-y-2">
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-gradient mb-2">{stat.number}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Testimonials with Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-700 border border-gray-100 animate-fade-in-up relative overflow-hidden"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-pink-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Client Image */}
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full object-cover mr-4 ring-2 ring-purple-100 group-hover:ring-purple-300 transition-all duration-300"
                  />
                  {/* Rating stars */}
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                
                {/* Quote */}
                <blockquote className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </blockquote>
                
                {/* Author info */}
                <div className="border-t border-gray-100 pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.author}</div>
                  <div className="text-sm text-gray-600 mb-2">{testimonial.company}</div>
                  <div className="text-sm font-medium text-transparent bg-gradient-to-r from-yummy-purple to-yummy-pink bg-clip-text">
                    {testimonial.result}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurClientsSection;
