
import { Target, Zap, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: Target,
    title: "Plan Your Growth",
    description: "💡 Dream big, strategize with us, and turn plans into profits.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Zap,
    title: "Execute & Optimize",
    description: "🎯 We bring your vision to life with precision and continuous optimization.",
    color: "from-blue-500 to-purple-500"
  },
  {
    icon: TrendingUp,
    title: "Scale with Results",
    description: "📈 As performance strengthens, we scale aggressively—we grow when you grow.",
    color: "from-pink-500 to-orange-500"
  }
];

const OnboardingSection = () => {
  return (
    <section id="onboarding" className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            How It <span className="text-gradient">Starts</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            🚀 We don't just launch ads—we build success step by step. Here's how your growth journey with AdsAlign.io begins:
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={`w-20 h-20 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center mx-auto mb-6 hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <h3 className="text-xl font-bold mb-3">{index + 1}️⃣ {step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <div className="text-center bg-white rounded-3xl p-8 shadow-lg animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <p className="text-lg text-gray-700 mb-4">
            🔥 No upfront risks, no long-term commitments—only results that fuel your growth.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OnboardingSection;
