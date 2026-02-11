
import React from 'react';
import { Quote } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: '200-Hr Graduate',
    text: 'PranaFlow didn’t just teach me how to teach yoga; it taught me how to live it. The instructors are incredibly knowledgeable and supportive.',
    avatar: 'https://picsum.photos/id/64/100/100',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Yoga Studio Owner',
    text: 'I send all my prospective teachers here. The focus on anatomy and safe alignment is unparalleled in the industry.',
    avatar: 'https://picsum.photos/id/91/100/100',
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Advanced 300-Hr Student',
    text: 'The modular format allowed me to continue my teaching career while deepening my practice. A truly flexible and professional school.',
    avatar: 'https://picsum.photos/id/103/100/100',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-zen border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold serif mb-4">Student Stories</h2>
          <div className="w-24 h-1 bg-sage/30 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white p-10 rounded-[2.5rem] shadow-sm relative">
              <Quote className="absolute top-8 right-8 h-10 w-10 text-sage/10" />
              <p className="text-gray-600 italic mb-8 leading-relaxed relative z-10">
                "{t.text}"
              </p>
              <div className="flex items-center space-x-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-sage/20" />
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-xs text-sage font-medium uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
