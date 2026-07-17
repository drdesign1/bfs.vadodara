import React from 'react';

export default function AboutPage() {
  return (
    <div className="py-16 max-w-4xl mx-auto px-4 space-y-8">
      <h1 className="text-3xl font-bold text-primaryBlue">About Brain Fitness Studio</h1>
      <p className="text-slate-600 leading-relaxed">
        Brain Fitness Studio is dedicated to nurturing young minds through innovative brain development programs. Our mission is to help children become confident learners by improving memory, concentration, observation, creativity and analytical thinking.
      </p>
      <div className="bg-lightBg p-6 rounded-xl border border-slate-100 space-y-4">
        <h3 className="font-bold text-primaryBlue">Our Comprehensive Mission</h3>
        <p className="text-sm text-slate-600">
          Our programs are explicitly structuralized for children who wish to perform better academically while developing lifelong adaptive cognitive skills. Whether your child struggles with focus or simply wants to enhance natural intelligence vectors, we provide a supportive and engaging ecosystem environment.
        </p>
      </div>
    </div>
  );
}