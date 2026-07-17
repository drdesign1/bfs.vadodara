"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';

const courses = [
  {
    title: "Mid Brain Activation",
    age: "5 to 15 Years",
    desc: "A specialized brain development program designed to enhance concentration, observation, intuition, and memory capabilities.",
    benefits: ["Improves Memory", "Better Focus & Concentration", "Reduces Screen Addiction", "Strong Left & Right Brain Coordination"],
    cta: "Know More",
    href: "/courses/mid-brain"
  },
  {
    title: "Rubik's Cube Training",
    age: "5 Years & Above",
    desc: "Develops structural logical thinking, high-speed spatial hand-eye coordination, patience, and systemic problem-solving skills.",
    benefits: ["Logical Thinking", "Hand-Eye Coordination", "Brain Synchronization", "Reduced Gadget Dependency"],
    cta: "Join Course",
    href: "/courses/rubiks-cube"
  },
  {
    title: "Handwriting Improvement",
    age: "5 Years & Above",
    desc: "Our course helps children write neatly, confidently, and efficiently while maximizing fine motor cognitive controls.",
    benefits: ["Better Handwriting", "Improved Fine Motor Skills", "Faster Writing Speed", "Better Presentation Skills"],
    cta: "Enroll Now",
    href: "/courses/handwriting"
  }
];

export default function CoursesSection() {
  return (
    <section id="courses" className="py-20 bg-lightBg px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primaryBlue">Programs We Offer</h2>
          <p className="text-darkText max-w-2xl mx-auto text-sm md:text-base">Empowering young minds with structural cognitive workflows tailored for target age milestones.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-semibold bg-secondarySky/10 text-secondarySky px-3 py-1 rounded-full uppercase tracking-wider">{course.age}</span>
                <h3 className="text-xl font-bold text-primaryBlue mt-3 mb-2">{course.title}</h3>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed">{course.desc}</p>
                
                <div className="space-y-2 mb-8">
                  {course.benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-medium text-darkText">
                      <Check size={14} className="text-lightGreen shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link href={course.href} className="w-full text-center py-2.5 bg-primaryBlue text-white rounded-xl text-sm font-medium hover:bg-opacity-95 transition flex items-center justify-center gap-2 group">
                {course.cta} <ArrowRight size={14} className="group-hover:translate-x-1 transition" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}