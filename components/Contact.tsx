
import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sage rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl">
          {/* Info Side */}
          <div className="lg:w-1/3 p-12 lg:p-20 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-4xl font-bold serif mb-8">Begin Your Journey</h2>
              <p className="text-white/80 mb-10 leading-relaxed">
                Have questions about our syllabus or payment plans? Our enrollment advisors are ready to help you take the next step.
              </p>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-white/10 rounded-full"><Mail className="h-5 w-5" /></div>
                  <span>namaste@pranaflow.yoga</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-white/10 rounded-full"><Phone className="h-5 w-5" /></div>
                  <span>+1 (555) 012-3456</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-white/10 rounded-full"><MapPin className="h-5 w-5" /></div>
                  <span>Ubud, Bali / Global Online</span>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <p className="text-sm font-bold uppercase tracking-widest mb-4 opacity-50">Follow Our Flow</p>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-white/50 transition-colors"><Instagram /></a>
                <a href="#" className="hover:text-white/50 transition-colors"><Facebook /></a>
                <a href="#" className="hover:text-white/50 transition-colors"><Youtube /></a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-2/3 bg-zen p-12 lg:p-20">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">First Name</label>
                  <input type="text" className="w-full bg-white border border-gray-100 px-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage" placeholder="Arjun" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Last Name</label>
                  <input type="text" className="w-full bg-white border border-gray-100 px-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage" placeholder="Das" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                <input type="email" className="w-full bg-white border border-gray-100 px-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage" placeholder="hello@example.com" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Program of Interest</label>
                <select className="w-full bg-white border border-gray-100 px-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage appearance-none">
                  <option>Select a program</option>
                  <option>200-Hour Foundation</option>
                  <option>300-Hour Advanced</option>
                  <option>Yin Yoga Specialization</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Your Message</label>
                <textarea rows={4} className="w-full bg-white border border-gray-100 px-4 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage" placeholder="Tell us about your practice..."></textarea>
              </div>
              <button type="submit" className="w-full bg-sage text-white py-5 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
