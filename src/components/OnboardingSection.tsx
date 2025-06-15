
import { Target, Zap, TrendingUp, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: Target,
    title: "Plan Your Growth",
    description: "💡 Dream big, strategize with us, and turn plans into profits.",
    color: "from-purple-500 to-pink-500",
    bgGradient: "from-purple-50 to-pink-50",
    number: "01"
  },
  {
    icon: Zap,
    title: "Execute & Optimize",
    description: "🎯 We bring your vision to life with precision and continuous optimization.",
    color: "from-blue-500 to-purple-500",
    bgGradient: "from-blue-50 to-purple-50",
    number: "02"
  },
  {
    icon: TrendingUp,
    title: "Scale with Results",
    description: "📈 As performance strengthens, we scale aggressively—we grow when you grow.",
    color: "from-pink-500 to-orange-500",
    bgGradient: "from-pink-50 to-orange-50",
    number: "03"
  }
];

const OnboardingSection = () => {
  return (
    <section id="onboarding" className="py-20 bg-gradient-to-br from-gray-50 via-white to-purple-50 overflow-hidden relative">
      {/* Background decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-10 blur-xl animate-float"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-10 blur-xl animate-float-slow"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-block">
            <h2 className="text-5xl md:text-6xl font-black mb-6 relative">
              How It <span className="text-gradient relative">Starts
                <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-yummy-purple to-yummy-pink rounded-full animate-shimmer"></div>
              </span>
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
            🚀 We don't just launch ads—we build success step by step. Here's how your growth journey with AdsAlign.io begins:
          </p>
        </div>

        {/* Enhanced Steps with connecting lines */}
        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-24 left-1/2 transform -translate-x-1/2 w-full max-w-4xl">
            <div className="flex justify-between items-center px-20">
              <div className="flex-1 h-1 bg-gradient-to-r from-purple-300 to-blue-300 rounded-full animate-shimmer"></div>
              <div className="w-4 h-4 bg-blue-400 rounded-full mx-8"></div>
              <div className="flex-1 h-1 bg-gradient-to-r from-blue-300 to-pink-300 rounded-full animate-shimmer"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="group relative animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Step number badge */}
                  <div className="text-center mb-6">
                    <div className={`relative w-20 h-20 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-all duration-500 shadow-lg group-hover:shadow-2xl`}>
                      <Icon className="w-10 h-10 text-white relative z-10" />
                      <div className="absolute inset-0 bg-white rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                      
                      {/* Floating number */}
                      <div className="absolute -top-3 -right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-gray-100">
                        <span className="text-sm font-bold text-gray-700">{step.number}</span>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced card */}
                  <div className={`relative bg-gradient-to-br ${step.bgGradient} rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-700 border border-gray-100 group-hover:-translate-y-2 overflow-hidden`}>
                    {/* Animated background blob */}
                    <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-r ${step.color} opacity-5 rounded-full blur-xl group-hover:scale-150 group-hover:opacity-15 transition-all duration-700`}></div>
                    
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                    
                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-yummy-purple group-hover:to-yummy-pink group-hover:bg-clip-text transition-all duration-500">
                        {step.title}
                      </h3>
                      
                      <p className="text-gray-600 leading-relaxed mb-6 group-hover:text-gray-700 transition-colors duration-300">
                        {step.description}
                      </p>
                      
                      {/* Enhanced animated arrow */}
                      <div className="flex items-center text-transparent bg-gradient-to-r from-yummy-purple to-yummy-pink bg-clip-text opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                        <span className="font-semibold mr-2">Next Step</span>
                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Enhanced Bottom Message */}
        <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="relative bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 group overflow-hidden max-w-4xl mx-auto">
            {/* Animated gradient border */}
            <div className="absolute inset-0 bg-gradient-to-r from-yummy-purple via-yummy-pink to-yummy-orange opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500"></div>
            
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yummy-purple/5 to-yummy-pink/5 rounded-full blur-xl"></div>
            
            <div className="relative z-10">
              <p className="text-xl text-gray-700 mb-6 font-medium leading-relaxed">
                🔥 No upfront risks, no long-term commitments—only results that fuel your growth.
              </p>
              
              <div className="inline-flex items-center space-x-2 text-transparent bg-gradient-to-r from-yummy-purple to-yummy-pink bg-clip-text font-semibold">
                <span>Ready to start your journey?</span>
                <ArrowRight className="w-5 h-5 animate-bounce-soft" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OnboardingSection;
