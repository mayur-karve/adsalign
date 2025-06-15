
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Why choose AdsAlign.io over other agencies?",
    answer: "We act as more than just an agency—we function as your Chief Marketing Officer (CMO). Our approach is hands-on, strategic, and performance-driven, ensuring every ad spend delivers results."
  },
  {
    question: "How do you track and optimize ad performance?",
    answer: "We use advanced tracking and data-driven optimization techniques to refine campaigns in real time. Our process involves deep analytics, audience segmentation, and continuous experimenting to maximize profitability."
  },
  {
    question: "How transparent is your process?",
    answer: "We maintain full transparency with real-time reporting, detailed insights, and regular strategy calls. You'll always know where your budget is going and what results it's driving."
  },
  {
    question: "What kind of support do you provide?",
    answer: "You get direct access to our team for quick resolutions, campaign updates, and strategy discussions—no long wait times, just real-time solutions."
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            🚀 Got questions? We've got answers. Here's everything you need to know about working with AdsAlign.io.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {index + 1}️⃣ {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="w-6 h-6 text-yummy-purple flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6 animate-fade-in-up">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
