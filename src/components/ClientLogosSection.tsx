
import { ShoppingCart, GraduationCap, Palette, Shirt, Home, Coffee, Smartphone, Car } from 'lucide-react';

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

        {/* Trust Indicators */}
        <div className="bg-gradient-to-r from-gray-50 to-purple-50 rounded-3xl p-8 text-center animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-gradient mb-2">100%</div>
              <div className="text-gray-600">Transparent Reporting</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-gradient mb-2">24/7</div>
              <div className="text-gray-600">Support & Optimization</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold text-gradient mb-2">0</div>
              <div className="text-gray-600">Setup Fees</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: '1s' }}>
          <p className="text-lg text-gray-600 mb-6">
            Ready to join our growing family of successful brands?
          </p>
          <div className="inline-flex items-center space-x-2 text-transparent bg-gradient-to-r from-yummy-purple to-yummy-pink bg-clip-text font-semibold text-lg">
            <span>Let's scale your business together</span>
            <div className="w-2 h-2 bg-gradient-to-r from-yummy-purple to-yummy-pink rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogosSection;
