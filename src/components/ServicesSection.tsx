
import { BarChart3, Lightbulb, Palette, Code } from 'lucide-react';

const services = [
  {
    icon: BarChart3,
    title: "Performance Marketing",
    description: "Maximize every rupee spent on paid ads—get expert-driven performance marketing that scales!",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Lightbulb,
    title: "Creative Strategy",
    description: "The right creatives make all the difference—get scroll-stopping ads that sell! We go beyond design—we craft strategies that drive conversions.",
    color: "from-blue-500 to-purple-500"
  },
  {
    icon: Palette,
    title: "Creative Design",
    description: "The perfect blend of creativity & strategy—designs that stop the scroll and drive action.",
    color: "from-pink-500 to-orange-500"
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Build high-performance landing pages & websites designed to drive sales and maximize ROI.",
    color: "from-green-500 to-blue-500"
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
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
                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover-lift border border-gray-100"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-yummy-purple group-hover:to-yummy-pink group-hover:bg-clip-text transition-all duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
