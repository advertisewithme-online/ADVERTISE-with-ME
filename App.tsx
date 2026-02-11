
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Programs from './components/Programs';
import YogaAssistant from './components/YogaAssistant';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-zen selection:bg-sage/20 selection:text-sage">
      <Navbar />
      <main>
        <Hero />
        
        {/* Intro Section */}
        <section id="about" className="py-24 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000" 
                    alt="Yoga Practice" 
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating Card */}
                <div className="absolute -bottom-10 -right-10 bg-sage p-10 rounded-[2.5rem] text-white shadow-xl max-w-xs hidden md:block">
                  <p className="text-3xl font-bold serif mb-2">15+</p>
                  <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Years of Tradition</p>
                </div>
              </div>
              
              <div>
                <h2 className="text-4xl md:text-5xl font-bold serif mb-8 leading-tight">
                  A Modern School for <br />
                  <span className="italic">Timeless Wisdom</span>
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  At PranaFlow, we believe yoga is more than physical posture; it's a profound system for awakening human potential. Our training combines rigorous anatomical science with deep spiritual roots.
                </p>
                <div className="space-y-6">
                  {[
                    "Lineage-based teachings updated for modern bodies",
                    "Comprehensive anatomy and biomechanics focus",
                    "Business of Yoga & Ethics mentorship",
                    "Post-graduation support and community access"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-4">
                      <div className="w-6 h-6 rounded-full bg-sage/10 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-sage"></div>
                      </div>
                      <span className="text-gray-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Programs />
        <YogaAssistant />
        <Testimonials />
        <Contact />
      </main>

      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="h-10 w-10 text-sage">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 8 8.2-7 10-14-1.2-14-1.2z"/><path d="M11 20a4 4 0 0 1-4-4v-1"/><path d="M11 20a4 4 0 0 0 4-4v-1"/></svg>
            </div>
            <span className="text-xl font-bold serif text-sage">PranaFlow</span>
          </div>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} PranaFlow Yoga Teacher Training. Registered Yoga School with Yoga Alliance.
          </p>
          <div className="mt-6 flex justify-center space-x-6 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <a href="#" className="hover:text-sage transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-sage transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-sage transition-colors">Refund Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
