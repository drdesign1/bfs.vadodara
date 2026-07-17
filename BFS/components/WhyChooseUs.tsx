import React from 'react';
import { Star } from 'lucide-react';

const reasons = [
  "Experienced Trainers", "Small Batch Size", "Scientific Learning Methods",
  "Regular Progress Tracking", "Personal Attention", "Interactive Learning",
  "Practical Brain Exercises", "Positive Learning Environment", "Affordable Courses",
  "Fun Activities"
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl font-bold text-primaryBlue">Why Parents Choose Us</h2>
          <p className="text-slate-600 text-sm">Providing data-driven child cognitive enhancement systems framework.</p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-4">
          {reasons.map((r, i) => (
            <div key={i} className="flex items-center gap-3 p-4 bg-lightBg rounded-xl border border-slate-100">
              <div className="bg-brightYellow/20 p-2 rounded-lg text-orangeAccent">
                <Star size={16} fill="currentColor" />
              </div>
              <span className="font-semibold text-sm text-darkText">{r}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}