
import { ShoppingCart, GraduationCap, BarChart3, Users } from 'lucide-react';

const caseStudies = [
  {
    icon: ShoppingCart,
    title: "Toy Brand Success",
    platform: "Shopify + Meta Ads",
    result: "₹1CR+ Sales",
    roas: "5X ROAS",
    description: "Scaled a toy brand from startup to ₹1CR+ in sales through strategic Meta Ads campaigns and Shopify optimization.",
    highlights: ["Audience segmentation strategy", "Creative testing framework", "Conversion rate optimization"],
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: GraduationCap,
    title: "EdTech Scaling",
    platform: "Meta Ads",
    result: "₹1L/day Budget",
    roas: "Doubled ROAS",
    description: "Successfully scaled an EdTech client's daily ad spend to ₹1L while maintaining profitability and doubling ROAS.",
    highlights: ["Advanced audience targeting", "Landing page optimization", "Real-time bid management"],
    color: "from-blue-500 to-purple-500"
  }
];

const CaseStudiesSection = () => {
  return (
    <section id="case-studies" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Case Studies & <span className="text-gradient">Results</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results from real clients. See how we've helped businesses scale their ad performance and drive substantial growth.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {caseStudies.map((study, index) => {
            const Icon = study.icon;
            return (
              <div
                key={study.title}
                className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${study.color} rounded-2xl flex items-center justify-center`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gradient">{study.result}</div>
                    <div className="text-sm text-gray-600">{study.roas}</div>
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-2">{study.title}</h3>
                <div className="text-sm font-medium text-yummy-purple mb-4">{study.platform}</div>
                <p className="text-gray-600 mb-6 leading-relaxed">{study.description}</p>

                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Strategy Highlights:</h4>
                  <ul className="space-y-2">
                    {study.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <BarChart3 className="w-4 h-4 text-yummy-purple" />
                        <span className="text-gray-600">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
