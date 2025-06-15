
import { Heart, Award, Coffee, Users } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              We're <span className="text-gradient">passionate</span> about design
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              YummyGum is a creative digital agency based in the heart of creativity. 
              We believe that great design isn't just about making things look pretty – 
              it's about creating meaningful experiences that connect people and brands.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our team of designers, developers, and strategists work together to craft 
              digital experiences that are not only beautiful but also functional, 
              accessible, and delightful to use.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Passion</h4>
                  <p className="text-sm text-gray-600">We love what we do</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Excellence</h4>
                  <p className="text-sm text-gray-600">Quality in every detail</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center">
                  <Coffee className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Dedication</h4>
                  <p className="text-sm text-gray-600">Committed to success</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Collaboration</h4>
                  <p className="text-sm text-gray-600">Better together</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image/Visual */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              {/* Main Image */}
              <div className="bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400 rounded-3xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="bg-white rounded-2xl p-8 transform -rotate-3">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-yummy-purple to-yummy-pink rounded-lg"></div>
                      <div className="h-4 bg-gray-200 rounded flex-1"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 bg-gray-100 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-20 bg-gradient-to-r from-purple-200 to-pink-200 rounded-lg"></div>
                      <div className="h-20 bg-gradient-to-r from-blue-200 to-purple-200 rounded-lg"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 bg-gray-100 rounded w-full"></div>
                      <div className="h-3 bg-gray-100 rounded w-2/3"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-r from-yummy-orange to-yummy-pink rounded-full opacity-80 animate-float"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-yummy-blue to-yummy-purple rounded-full opacity-60 animate-float-slow"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
