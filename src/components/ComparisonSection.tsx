
import React from 'react';
import { X, Check } from 'lucide-react';

const comparisons = [
  {
    category: "Execution Speed",
    others: "Slow execution, delayed results",
    adsalign: "Fast execution, real-time scaling"
  },
  {
    category: "Strategy Approach",
    others: "Generic, one-size-fits-all strategies",
    adsalign: "Tailored strategies, deep research"
  },
  {
    category: "Optimization",
    others: "No real-time optimization, no transparency",
    adsalign: "Strong analytical proficiency, data-driven decisions"
  },
  {
    category: "Pricing Model",
    others: "High retainers, no guaranteed results",
    adsalign: "Performance-based pricing, results first"
  }
];

const ComparisonSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            What Makes Us <span className="text-gradient">Stand Out?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Here's how AdsAlign.io delivers results where most agencies fall short. 🚀
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden animate-fade-in-up">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Headers */}
            <div className="p-6 bg-gray-50">
              <h3 className="text-xl font-bold text-center text-gray-500">OTHERS ❌</h3>
            </div>
            <div className="p-6 bg-gray-50">
              <h3 className="text-xl font-bold text-center text-gray-700">Category</h3>
            </div>
            <div className="p-6 bg-gradient-to-r from-yummy-purple to-yummy-pink">
              <h3 className="text-xl font-bold text-center text-white">ADSALIGN.IO ✅</h3>
            </div>

            {/* Comparison Rows */}
            {comparisons.map((comparison, index) => (
              <React.Fragment key={comparison.category}>
                <div className="p-6 flex items-center space-x-3">
                  <X className="w-6 h-6 text-red-500 flex-shrink-0" />
                  <span className="text-gray-600">{comparison.others}</span>
                </div>
                <div className="p-6 bg-gray-50">
                  <div className="text-center font-semibold text-gray-900">{comparison.category}</div>
                </div>
                <div className="p-6 flex items-center space-x-3 bg-gradient-to-r from-green-50 to-blue-50">
                  <Check className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{comparison.adsalign}</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
