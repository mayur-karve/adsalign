
import { Mail, Phone, MapPin, Send, Calendar } from 'lucide-react';
import { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    message: ''
  });

  const openCalendly = () => {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({
        url: 'https://calendly.com/your-link' // Replace with your actual Calendly link
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blob animate-float"></div>
        <div className="absolute bottom-32 right-20 w-40 h-40 bg-white/5 rounded-full blob animate-float-slow"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column - Contact Info */}
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Ready to scale your <span className="text-gradient">ads profitably?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 leading-relaxed">
              Book a strategy call with our experts and discover how we can transform 
              your ad performance and drive substantial growth.
            </p>

            {/* Quick Book Button */}
            <div className="mb-12">
              <button
                onClick={openCalendly}
                className="bg-gradient-to-r from-yummy-purple to-yummy-pink text-white py-4 px-8 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-3"
              >
                <Calendar className="w-6 h-6" />
                <span>💡 Book a Strategy Call Now</span>
              </button>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-yummy-purple to-yummy-pink rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Email</h4>
                  <p className="text-gray-300">hello@adsalign.io</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-yummy-blue to-yummy-purple rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Phone</h4>
                  <p className="text-gray-300">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-yummy-pink to-yummy-orange rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Location</h4>
                  <p className="text-gray-300">Mumbai, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:border-yummy-pink focus:outline-none focus:ring-2 focus:ring-yummy-pink/50 transition-all text-white placeholder-gray-400"
                      placeholder="John"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:border-yummy-pink focus:outline-none focus:ring-2 focus:ring-yummy-pink/50 transition-all text-white placeholder-gray-400"
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:border-yummy-pink focus:outline-none focus:ring-2 focus:ring-yummy-pink/50 transition-all text-white placeholder-gray-400"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:border-yummy-pink focus:outline-none focus:ring-2 focus:ring-yummy-pink/50 transition-all text-white placeholder-gray-400"
                    placeholder="Your Company"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Project Type</label>
                  <select 
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:border-yummy-pink focus:outline-none focus:ring-2 focus:ring-yummy-pink/50 transition-all text-white"
                    required
                  >
                    <option value="" className="text-gray-900">Select a service</option>
                    <option value="performance-marketing" className="text-gray-900">Performance Marketing</option>
                    <option value="creative-strategy" className="text-gray-900">Creative Strategy</option>
                    <option value="creative-design" className="text-gray-900">Creative Design</option>
                    <option value="web-development" className="text-gray-900">Web Development</option>
                    <option value="full-service" className="text-gray-900">Full Service Package</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Monthly Ad Budget</label>
                  <select 
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:border-yummy-pink focus:outline-none focus:ring-2 focus:ring-yummy-pink/50 transition-all text-white"
                  >
                    <option value="" className="text-gray-900">Select budget range</option>
                    <option value="50k-1l" className="text-gray-900">₹50K - ₹1L</option>
                    <option value="1l-5l" className="text-gray-900">₹1L - ₹5L</option>
                    <option value="5l-10l" className="text-gray-900">₹5L - ₹10L</option>
                    <option value="10l+" className="text-gray-900">₹10L+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:border-yummy-pink focus:outline-none focus:ring-2 focus:ring-yummy-pink/50 transition-all resize-none text-white placeholder-gray-400"
                    placeholder="Tell us about your goals and challenges..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-yummy-purple to-yummy-pink text-white py-3 px-6 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Send Message</span>
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
