
import React from 'react';
import { Clock, Users, Award, ChevronRight } from 'lucide-react';
import { Program } from '../types';

const programs: Program[] = [
  {
    id: 'yt200',
    title: 'Foundational 200-Hour YTT',
    duration: '4 Weeks Intensive',
    description: 'Perfect for dedicated practitioners looking to transition into teaching. Deep dive into anatomy, alignment, and yoga philosophy.',
    price: '$2,499',
    image: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'yt300',
    title: 'Advanced 300-Hour YTT',
    duration: '6 Weeks Modular',
    description: 'For existing teachers (RYT-200) wanting to refine their voice, study advanced pranayama, and master intelligent sequencing.',
    price: '$3,200',
    image: 'https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'yin',
    title: 'Yin & Restorative Specialty',
    duration: '50-Hour Certification',
    description: 'Focus on the meditative, cooling aspect of yoga. Learn to guide others through slow-paced, therapeutic stretches.',
    price: '$850',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
  },
];

const Programs: React.FC = () => {
  return (
    <section id="programs" className="py-24 bg-zen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold serif mb-6">Our Training Pathways</h2>
            <p className="text-gray-600 text-lg">
              Whether you're starting your teaching journey or deepening a lifelong practice, we have a specialized curriculum tailored for you.
            </p>
          </div>
          <button className="text-sage font-semibold flex items-center group">
            View Comparison Table <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program) => (
            <div key={program.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100">
              <div className="h-64 overflow-hidden relative">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-sage">
                  CERTIFIED
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center space-x-2 text-sage mb-2">
                  <Clock className="h-4 w-4" />
                  <span className="text-xs font-semibold tracking-wider uppercase">{program.duration}</span>
                </div>
                <h3 className="text-2xl font-bold serif mb-4">{program.title}</h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {program.description}
                </p>
                <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">{program.price}</span>
                  <button className="bg-sage text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all">
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-sage rounded-[3rem] p-8 md:p-16 text-white overflow-hidden relative">
          <div className="relative z-10 max-w-3xl">
            <h3 className="text-3xl md:text-4xl font-bold serif mb-6">Why Train at PranaFlow?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/10 rounded-2xl">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Yoga Alliance Accredited</h4>
                  <p className="text-white/70 text-sm">International recognition upon completion of any major course.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/10 rounded-2xl">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Small Cohort Sizes</h4>
                  <p className="text-white/70 text-sm">We limit groups to 15 students to ensure intimate, hands-on learning.</p>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
