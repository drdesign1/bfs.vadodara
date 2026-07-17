import React from 'react';
import { XCircle, CheckCircle } from 'lucide-react';

export default function BeforeAfter() {
  const points = [
    { before: "Poor Concentration", after: "Strong Focus" },
    { before: "Hyperactive Behaviour", after: "Disciplined Behaviour" },
    { before: "Slow Reading", after: "Faster Reading" },
    { before: "Weak Memory", after: "Better Memory" },
    { before: "High Screen Time", after: "Reduced Screen Addiction" },
    { before: "Lack of Confidence", after: "Confident Personality" },
    { before: "Poor Handwriting", after: "Better Writing" }
  ];

  return (
    <section className="py-20 bg-lightBg px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-primaryBlue text-center mb-12">See the Transformation</h2>
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          <div className="p-6 md:p-8 bg-slate-50/50">
            <h3 className="text-lg font-bold text-red-600 mb-6 flex items-center gap-2">⚠️ Before Studio Sessions</h3>
            <div className="space-y-3">
              {points.map((p, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-slate-600">
                  <XCircle size={16} className="text-red-500 shrink-0" />
                  <span>{p.before}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="p-6 md:p-8">
            <h3 className="text-lg font-bold text-emerald-600 mb-6 flex items-center gap-2">✨ After Studio Framework</h3>
            <div className="space-y-3">
              {points.map((p, i) => (
                <div key={i} className="flex items-center gap-3 text-sm font-semibold text-darkText">
                  <CheckCircle size={16} className="text-emerald-500 shrink-0" />
                  <span>{p.after}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}