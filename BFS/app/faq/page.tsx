import React from 'react';

const faqs = [
  { q: "What is Mid Brain Activation?", a: "It is a brain development program designed to improve memory, concentration, creativity and learning abilities." },
  { q: "What is the right age?", a: "Children between 5 and 15 years can benefit from Mid Brain Activation." },
  { q: "Is Rubik's Cube useful?", a: "Yes. It develops logical thinking, hand-eye coordination and problem-solving skills." },
  { q: "How long is each class?", a: "Class duration depends on the selected course. Please contact us for exact batch tracking details." }
];

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  };

  return (
    <div className="py-16 max-w-3xl mx-auto px-4">
      <script
        type="application/ld-json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <h1 className="text-3xl font-bold text-primaryBlue text-center mb-12">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {faqs.map((f, i) => (
          <div key={i} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-primaryBlue mb-2">{f.q}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}