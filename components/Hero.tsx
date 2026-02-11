
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=2000"
          alt="Yoga Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight serif">
          Discover Your Inner <br />
          <span className="italic">Sanctuary</span>
        </h1>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Embark on a transformative journey with our world-class 200 & 300-hour Yoga Teacher Training. Roots in tradition, wings for the future.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#programs"
            className="w-full sm:w-auto px-8 py-4 bg-white text-sage font-semibold rounded-full hover:bg-opacity-95 transition-all shadow-lg hover:-translate-y-1"
          >
            Explore Training
          </a>
          <a
            href="#about"
            className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-all"
          >
            Our Philosophy
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
