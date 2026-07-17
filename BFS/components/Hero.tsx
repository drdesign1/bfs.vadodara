"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle, ArrowRight, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primaryBlue to-slate-900 text-white py-20 lg:py-32 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <span className="bg-secondarySky/20 text-secondarySky px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase">
            🚀 Unlock Your Child's Hidden Potential
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
            Train Your Brain. <br/>
            <span className="text-brightYellow">Excel Tomorrow.</span>
          </h1>
          <p className="text-base md:text-lg text-slate-300 max-w-xl">
            Helping children improve focus, memory, creativity, confidence and learning skills through scientifically designed brain development programs.
          </p>
          
          <div className="space-y-2">
            {["Mid Brain Activation", "Rubik's Cube Training", "Handwriting Improvement"].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-slate-200">
                <CheckCircle size={16} className="text-lightGreen" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link href="/contact" className="bg-orangeAccent text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:bg-opacity-90 transition flex items-center gap-2 group">
              Book Free Demo <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
            </Link>
            <a href="tel:+919428692539" className="border border-white/30 hover:bg-white/10 text-white px-6 py-3 rounded-xl font-medium transition flex items-center gap-2">
              <Phone size={16} /> Call Now
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="w-full max-w-md h-[400px] bg-slate-800/80 rounded-2xl border border-white/10 flex flex-col justify-center items-center p-8 text-center shadow-2xl backdrop-blur-sm">
            <span className="text-6xl mb-4">✨</span>
            <h3 className="text-2xl font-bold mb-2">Every Child Has Unlimited Potential</h3>
            <p className="text-sm text-slate-400">Specially engineered interactive classes providing premium cognitive and neural stimulation tools.</p>
          </div>
        </motion.div>
      </div>

      <div className="mt-16 border-t border-white/10 pt-8 max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {[
          { metric: "500+", text: "Happy Students" },
          { metric: "95%", text: "Parents Satisfaction" },
          { metric: "3+", text: "Specialized Courses" },
          { metric: "10+", text: "Years Experience" }
        ].map((stat, i) => (
          <div key={i} className="space-y-1">
            <div className="text-3xl md:text-4xl font-extrabold text-brightYellow">{stat.metric}</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider">{stat.text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}