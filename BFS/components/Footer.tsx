import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-primaryBlue text-white border-t border-white/10 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="space-y-4">
          <h4 className="text-lg font-bold">🧠 Brain Fitness Studio</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Helping children become confident, creative and successful learners through innovative brain development programs.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2 text-xs text-slate-300">
            <Link href="/" className="hover:text-white">Home</Link>
            <Link href="/about" className="hover:text-white">About Us</Link>
            <Link href="/courses" className="hover:text-white">Our Courses</Link>
            <Link href="/faq" className="hover:text-white">FAQs</Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Courses</h4>
          <div className="flex flex-col gap-2 text-xs text-slate-300">
            <Link href="/courses/mid-brain" className="hover:text-white">Mid Brain Activation</Link>
            <Link href="/courses/rubiks-cube" className="hover:text-white">Rubik's Cube Training</Link>
            <Link href="/courses/handwriting" className="hover:text-white">Handwriting Improvement</Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Contact Info</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            FF-17-B, Pujer Complex, Subhanpura, Vadodara<br/>
            Phone: +91 94286 92539<br/>
            Instagram: @brain.fitness.studio
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-6 text-center text-xs text-slate-400 flex flex-wrap justify-between gap-4">
        <p>© 2026 Brain Fitness Studio. All Rights Reserved.</p>
        <p>Designed for Better Learning & Brain Development.</p>
      </div>
    </footer>
  );
}