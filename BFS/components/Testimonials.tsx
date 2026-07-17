import React from 'react';

const reviews = [
  { text: "Our child became more confident within a few weeks. His concentration and handwriting improved significantly.", parent: "Verified Parent", loc: "Vadodara" },
  { text: "Rubik's Cube training helped improve logical thinking and patience.", parent: "Verified Parent", loc: "Vadodara" },
  { text: "The Mid Brain Activation sessions made learning enjoyable and reduced screen addiction.", parent: "Verified Parent", loc: "Vadodara" }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-lightBg px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-primaryBlue text-center mb-12">What Parents Say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="text-brightYellow mb-3">★★★★★</div>
                <p className="text-sm text-slate-600 italic leading-relaxed">"{r.text}"</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-50">
                <div className="font-bold text-xs text-primaryBlue">{r.parent}</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wide">{r.loc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}