
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const openCalendly = () => {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({
        url: 'https://calendly.com/your-link' // Replace with your actual Calendly link
      });
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/20">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-yummy-purple to-yummy-pink rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">AdsAlign.io</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-700 hover:text-yummy-purple transition-colors font-medium">
              Services
            </a>
            <a href="#onboarding" className="text-gray-700 hover:text-yummy-purple transition-colors font-medium">
              How It Works
            </a>
            <a href="#case-studies" className="text-gray-700 hover:text-yummy-purple transition-colors font-medium">
              Case Studies
            </a>
            <a href="#faq" className="text-gray-700 hover:text-yummy-purple transition-colors font-medium">
              FAQ
            </a>
            <a href="#contact" className="text-gray-700 hover:text-yummy-purple transition-colors font-medium">
              Contact
            </a>
            <button 
              onClick={openCalendly}
              className="bg-gradient-to-r from-yummy-purple to-yummy-pink text-white px-6 py-2 rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              💡 Talk to Our Experts
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 animate-fade-in-up">
            <div className="flex flex-col space-y-4">
              <a href="#services" className="text-gray-700 hover:text-yummy-purple transition-colors font-medium">
                Services
              </a>
              <a href="#onboarding" className="text-gray-700 hover:text-yummy-purple transition-colors font-medium">
                How It Works
              </a>
              <a href="#case-studies" className="text-gray-700 hover:text-yummy-purple transition-colors font-medium">
                Case Studies
              </a>
              <a href="#faq" className="text-gray-700 hover:text-yummy-purple transition-colors font-medium">
                FAQ
              </a>
              <a href="#contact" className="text-gray-700 hover:text-yummy-purple transition-colors font-medium">
                Contact
              </a>
              <button 
                onClick={openCalendly}
                className="bg-gradient-to-r from-yummy-purple to-yummy-pink text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition-all duration-300 w-fit"
              >
                💡 Talk to Our Experts
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
