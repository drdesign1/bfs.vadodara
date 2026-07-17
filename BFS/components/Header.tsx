"use client";
import React, { useState } from 'react';
import Link from 'next/next-preloaded-product-link'; // Alternative to prevent default router conflicts or use native Next link
import LinkComponent from 'next/link';
import { Phone, Calendar, MessageSquare, Menu, X, Clock, MapPin } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-sm">
      <div className="bg-primaryBlue text-white text-xs py-2 px-4 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><Phone size={12} /> +91 94286 92539</span>
          <span className="flex items-center gap-1"><MapPin size={12} /> Vadodara, Gujarat</span>
        </div>
        <div className="flex items-center gap-1"><Clock size={12} /> Mon-Sat: 10:00 AM - 7:00 PM</div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <LinkComponent href="/" className="text-xl font-bold text-primaryBlue flex items-center gap-2">
          <span>🧠 Brain Fitness Studio</span>
        </LinkComponent>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-darkText">
          <LinkComponent href="/" className="hover:text-secondarySky transition">Home</LinkComponent>
          <LinkComponent href="/about" className="hover:text-secondarySky transition">About</LinkComponent>
          <LinkComponent href="/courses" className="hover:text-secondarySky transition">Courses</LinkComponent>
          <LinkComponent href="/faq" className="hover:text-secondarySky transition">FAQ</LinkComponent>
          <LinkComponent href="/contact" className="hover:text-secondarySky transition">Contact</LinkComponent>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+919428692539" className="bg-primaryBlue text-white px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1 hover:bg-opacity-90 transition">
            <Phone size={14} /> Call Now
          </a>
          <LinkComponent href="/contact" className="bg-orangeAccent text-white px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1 hover:bg-opacity-90 transition">
            <Calendar size={14} /> Free Demo
          </LinkComponent>
        </div>

        <button className="md:hidden text-primaryBlue" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-3 flex flex-col font-medium shadow-inner">
          <LinkComponent href="/" onClick={() => setMobileMenuOpen(false)}>Home</LinkComponent>
          <LinkComponent href="/about" onClick={() => setMobileMenuOpen(false)}>About</LinkComponent>
          <LinkComponent href="/courses" onClick={() => setMobileMenuOpen(false)}>Courses</LinkComponent>
          <LinkComponent href="/faq" onClick={() => setMobileMenuOpen(false)}>FAQ</LinkComponent>
          <LinkComponent href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</LinkComponent>
          <div className="pt-2 flex flex-col gap-2">
            <a href="tel:+919428692539" className="bg-primaryBlue text-white text-center py-2 rounded-md flex justify-center items-center gap-2"><Phone size={16}/> Call Now</a>
            <LinkComponent href="/contact" className="bg-orangeAccent text-white text-center py-2 rounded-md flex justify-center items-center gap-2" onClick={() => setMobileMenuOpen(false)}><Calendar size={16}/> Book Free Demo</LinkComponent>
          </div>
        </div>
      )}
    </header>
  );
}