
import { BarChart3, Lightbulb, Palette, Code } from 'lucide-react';

const services = [
  {
    icon: BarChart3,
    title: "Performance Marketing",
    description: "Maximize every rupee spent on paid ads—get expert-driven performance marketing that scales!",
    color: "from-purple-500 to-pink-500",
    bgGradient: "from-purple-50 to-pink-50"
  },
  {
    icon: Lightbulb,
    title: "Creative Strategy",
    description: "The right creatives make all the difference—get scroll-stopping ads that sell! We go beyond design—we craft strategies that drive conversions.",
    color: "from-blue-500 to-purple-500",
    bgGradient: "from-blue-50 to-purple-50"
  },
  {
    icon: Palette,
    title: "Creative Design",
    description: "The perfect blend of creativity & strategy—designs that stop the scroll and drive action.",
    color: "from-pink-500 to-orange-500",
    bgGradient: "from-pink-50 to-orange-50"
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Build high-performance landing pages & websites designed to drive sales and maximize ROI.",
    color: "from-green-500 to-blue-500",
    bgGradient: "from-green-50 to-blue-50"
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine data-driven strategies with creative excellence to deliver 
            exceptional results that drive growth and maximize your ad spend ROI.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group relative bg-gradient-to-br ${service.bgGradient} rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-700 hover-lift border border-gray-100 animate-fade-in-up overflow-hidden`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Animated background blob */}
                <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-r ${service.color} opacity-10 rounded-full blur-xl group-hover:scale-150 group-hover:opacity-20 transition-all duration-700`}></div>
                
                {/* Animated border gradient */}
                <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-yummy-purple group-hover:to-yummy-pink group-hover:bg-clip-text transition-all duration-500">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {service.description}
                  </p>
                  
                  {/* Animated arrow */}
                  <div className="mt-6 flex items-center text-transparent bg-gradient-to-r from-yummy-purple to-yummy-pink bg-clip-text opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-500">
                    <span className="font-semibold mr-2">Learn More</span>
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
