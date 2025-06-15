
import { ShoppingCart, GraduationCap, Palette, Shirt, Home, Coffee, Smartphone, Car, ArrowRight, Sparkles } from 'lucide-react';

const clientLogos = [
  {
    name: "ToyLand India",
    icon: ShoppingCart,
    industry: "E-commerce",
    color: "from-purple-500 to-pink-500"
  },
  {
    name: "EduTech Solutions",
    icon: GraduationCap,
    industry: "Education",
    color: "from-blue-500 to-purple-500"
  },
  {
    name: "Fashion Forward",
    icon: Shirt,
    industry: "Fashion",
    color: "from-pink-500 to-orange-500"
  },
  {
    name: "Creative Studio",
    icon: Palette,
    industry: "Design",
    color: "from-green-500 to-blue-500"
  },
  {
    name: "HomeDecor Plus",
    icon: Home,
    industry: "Home & Living",
    color: "from-orange-500 to-red-500"
  },
  {
    name: "Cafe Connect",
    icon: Coffee,
    industry: "Food & Beverage",
    color: "from-amber-500 to-orange-500"
  },
  {
    name: "TechGadgets",
    icon: Smartphone,
    industry: "Technology",
    color: "from-blue-500 to-teal-500"
  },
  {
    name: "AutoCare Pro",
    icon: Car,
    industry: "Automotive",
    color: "from-gray-600 to-gray-800"
  }
];

const ClientLogosSection = () => {
  return (
    <section id="client-logos" className="py-20 bg-white overflow-hidden relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-purple-100 via-transparent to-pink-100"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Trusted by <span className="text-gradient">Growing Brands</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From startups to established businesses, we partner with brands across industries to drive exceptional growth.
          </p>
        </div>

        {/* Scrolling Client Logos */}
        <div className="mb-16 overflow-hidden">
          <div className="flex space-x-8 scroll-right-to-left">
            {/* Double the logos for seamless scrolling */}
            {[...clientLogos, ...clientLogos].map((client, index) => {
              const Icon = client.icon;
              return (
                <div
                  key={`${client.name}-${index}`}
                  className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100 text-center min-w-[200px] flex-shrink-0 hover:-translate-y-2 mb-8"
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${client.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="font-bold text-gray-900 mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-yummy-purple group-hover:to-yummy-pink group-hover:bg-clip-text transition-all duration-500">
                    {client.name}
                  </h3>
                  
                  <p className="text-sm text-gray-500 group-hover:text-gray-600 transition-colors duration-300">
                    {client.industry}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Premium Trust Indicators with sophisticated design */}
        <div className="relative mb-20 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="relative bg-white/95 backdrop-blur-xl rounded-4xl p-12 border border-white/60 shadow-2xl overflow-hidden">
            {/* Enhanced gradient backgrounds */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-50/80 via-transparent to-pink-50/80"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-100/20 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-pink-100/20 to-transparent rounded-full blur-3xl"></div>
            
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="group text-center transform hover:-translate-y-2 transition-all duration-500">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto shadow-xl group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500">
                    <span className="text-4xl font-black text-white">100</span>
                    <span className="text-lg font-bold text-white">%</span>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-white" />
                  </div>
                </div>
                <div className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-500">
                  Transparent Reporting
                </div>
                <div className="text-gray-600 font-medium leading-relaxed">
                  Complete visibility into every campaign metric and performance indicator
                </div>
              </div>

              <div className="group text-center transform hover:-translate-y-2 transition-all duration-500">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl flex items-center justify-center mx-auto shadow-xl group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500">
                    <span className="text-2xl font-black text-white">24/7</span>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center animate-pulse">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
                <div className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-500">
                  Support & Optimization
                </div>
                <div className="text-gray-600 font-medium leading-relaxed">
                  Round-the-clock monitoring and continuous campaign optimization
                </div>
              </div>

              <div className="group text-center transform hover:-translate-y-2 transition-all duration-500">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-3xl flex items-center justify-center mx-auto shadow-xl group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500">
                    <span className="text-5xl font-black text-white">0</span>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-white">₹</span>
                  </div>
                </div>
                <div className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-green-600 group-hover:to-blue-600 group-hover:bg-clip-text transition-all duration-500">
                  Setup Fees
                </div>
                <div className="text-gray-600 font-medium leading-relaxed">
                  Get started immediately with zero upfront costs or hidden charges
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Call to Action Section */}
        <div className="relative text-center animate-fade-in-up" style={{ animationDelay: '1s' }}>
          {/* Enhanced background elements */}
          <div className="absolute inset-0 -m-20">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-purple-100/30 via-pink-100/20 to-orange-100/30 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative">
            {/* Premium question with enhanced typography */}
            <div className="mb-12">
              <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 leading-tight">
                Ready to join our growing family of 
                <span className="block text-gradient mt-2">successful brands?</span>
              </h3>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium leading-relaxed">
                Let's transform your digital marketing strategy and scale your business to new heights
              </p>
            </div>

            {/* Enhanced CTA with premium styling */}
            <div className="group relative inline-flex items-center">
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 animate-pulse"></div>
              
              {/* Main CTA container */}
              <div className="relative bg-white/95 backdrop-blur-xl rounded-2xl p-8 border border-white/60 shadow-2xl group-hover:shadow-3xl transition-all duration-700 group-hover:-translate-y-2">
                <div className="flex items-center space-x-6">
                  {/* Animated icon */}
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      <Sparkles className="w-8 h-8 text-white animate-pulse" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-bounce"></div>
                  </div>
                  
                  {/* CTA text */}
                  <div className="text-left">
                    <div className="text-2xl md:text-3xl font-black text-transparent bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text mb-2 tracking-tight">
                      Let's scale your business together
                    </div>
                    <div className="text-gray-600 font-semibold tracking-wide">
                      Start your growth journey today
                    </div>
                  </div>
                  
                  {/* Animated arrow */}
                  <div className="relative">
                    <ArrowRight className="w-8 h-8 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-2 transition-all duration-500" />
                    <div className="absolute inset-0 w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                  </div>
                </div>
                
                {/* Floating particles effect */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-2 right-4 w-1 h-1 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '0s' }}></div>
                  <div className="absolute top-6 right-8 w-1 h-1 bg-pink-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                  <div className="absolute bottom-4 left-6 w-1 h-1 bg-orange-400 rounded-full animate-ping" style={{ animationDelay: '2s' }}></div>
                </div>
              </div>
            </div>

            {/* Trust indicators below CTA */}
            <div className="mt-12 flex flex-wrap justify-center items-center space-x-8 opacity-70">
              <div className="flex items-center space-x-2 text-sm font-semibold text-gray-600">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>No contracts</span>
              </div>
              <div className="flex items-center space-x-2 text-sm font-semibold text-gray-600">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span>Free consultation</span>
              </div>
              <div className="flex items-center space-x-2 text-sm font-semibold text-gray-600">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                <span>Results guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogosSection;
