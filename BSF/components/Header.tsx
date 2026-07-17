"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, Calendar, Menu, X, Clock, MapPin } from 'lucide-react';
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-sm">
      <div className="bg-primaryBlue text-white text-xs py-2 px-4 flex justify-between items-center">
        <div className="flex gap-4"><span className="flex items-center gap-1"><Phone size={12}/> +91 94286 92539</span></div>
        <div><span className="flex items-center gap-1"><Clock size={12}/> Mon-Sat: 10AM - 7PM</span></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-primaryBlue">🧠 Brain Fitness Studio</Link>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="/">Home</Link><Link href="/about">About</Link><Link href="/courses">Courses</Link><Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </header>
  );
}
