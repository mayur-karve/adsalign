import React from 'react';
import { X, Check, Zap } from 'lucide-react';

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
    <section className="py-24 bg-gradient-to-br from-purple-50 via-white to-pink-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-200/20 to-pink-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Premium Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-purple-100 mb-6">
            <Zap className="w-4 h-4 text-purple-600 mr-2" />
            <span className="text-sm font-medium text-purple-700">What Sets Us Apart</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
            What Makes Us <span className="text-gradient">Stand Out?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Here's how AdsAlign.io delivers results where most agencies fall short. 🚀
          </p>
        </div>

        {/* Modern Comparison Layout */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            
            {/* Header Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 border-b border-gray-100">
              <div className="bg-gradient-to-br from-red-50 to-orange-50 p-8 text-center border-r border-gray-100">
                <div className="flex items-center justify-center space-x-3 mb-2">
                  <X className="w-6 h-6 text-red-500" />
                  <h3 className="text-xl font-bold text-gray-700">OTHERS</h3>
                </div>
                <p className="text-sm text-gray-500">Typical agencies</p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-purple-50/30 p-8 text-center border-r border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-2">CATEGORY</h3>
                <p className="text-sm text-gray-500">Comparison points</p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-8 text-center">
                <div className="flex items-center justify-center space-x-3 mb-2">
                  <Check className="w-6 h-6 text-white" />
                  <h3 className="text-xl font-bold text-white">ADSALIGN.IO</h3>
                </div>
                <p className="text-sm text-purple-100">Performance leaders</p>
              </div>
            </div>

            {/* Comparison Rows */}
            {comparisons.map((comparison, index) => (
              <div key={comparison.category} className="grid grid-cols-1 lg:grid-cols-3 border-b border-gray-50 last:border-b-0 group hover:bg-gray-50/50 transition-all duration-300">
                
                {/* Others Column */}
                <div className="p-8 border-r border-gray-100 bg-gradient-to-br from-red-50/30 to-transparent group-hover:from-red-50/50">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mt-1">
                      <X className="w-4 h-4 text-red-500" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-600 leading-relaxed font-medium">{comparison.others}</p>
                    </div>
                  </div>
                </div>
                
                {/* Category Column */}
                <div className="p-8 border-r border-gray-100 bg-gradient-to-br from-gray-50/30 to-purple-50/10 group-hover:from-gray-50/50">
                  <div className="text-center">
                    <div className="inline-flex items-center px-4 py-2 bg-white rounded-full border border-gray-200 shadow-sm">
                      <span className="font-bold text-gray-800 text-lg">{comparison.category}</span>
                    </div>
                  </div>
                </div>
                
                {/* AdsAlign Column */}
                <div className="p-8 bg-gradient-to-br from-green-50/30 to-blue-50/30 group-hover:from-green-50/50">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mt-1">
                      <Check className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-700 leading-relaxed font-semibold">{comparison.adsalign}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="inline-flex items-center space-x-3 px-8 py-4 bg-white/80 backdrop-blur-sm rounded-full border border-purple-100 shadow-lg">
              <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
              <span className="text-lg font-semibold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
                Ready to experience the difference?
              </span>
              <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
