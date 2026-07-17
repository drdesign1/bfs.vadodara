import React from 'react';

const steps = [
  { step: "①", title: "Free Consultation", desc: "Understand your child's current learning abilities." },
  { step: "②", title: "Assessment", desc: "Evaluate concentration, memory and learning style." },
  { step: "③", title: "Course Selection", desc: "Choose the most suitable program." },
  { step: "④", title: "Regular Practice", desc: "Weekly interactive sessions with guided activities." },
  { step: "⑤", title: "Progress Tracking", desc: "Parents receive regular updates about improvements." }
];

export default function HowWeWork() {
  return (
    <section className="py-20 bg-white px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-primaryBlue text-center mb-12">Simple Learning Process</h2>
        <div className="grid md:grid-cols-5 gap-6 relative">
          {steps.map((s, idx) => (
            <div key={idx} className="space-y-2 text-center relative bg-lightBg p-4 rounded-xl border border-slate-100">
              <div className="text-2xl font-bold text-secondarySky">{s.step}</div>
              <h3 className="font-bold text-sm text-primaryBlue">{s.title}</h3>
              <p className="text-xs text-slate-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}