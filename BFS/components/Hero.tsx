"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';
export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-primaryBlue to-slate-900 text-white py-20 px-4 text-center">
      <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold text-brightYellow">Train Your Brain. Unlock Your Child's Hidden Potential.</h1>
        <p className="text-lg text-slate-300">Helping children improve focus, memory, creativity, confidence and learning skills.</p>
        <Link href="/contact" className="inline-block bg-orangeAccent px-6 py-3 rounded-xl font-bold">Book Free Demo</Link>
      </motion.div>
    </section>
  );
}
