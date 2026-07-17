"use client";
import React from 'react';
import { useForm } from 'react-hook-form';

export default function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = (data: any) => {
    alert("Thank you! Your Demo Session request has been recorded successfully.");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-slate-100 space-y-4">
      <h3 className="text-xl font-bold text-primaryBlue">Book Your Free Demo Session</h3>
      <p className="text-xs text-slate-500">Fill details to confirm your child's free assessment seat.</p>
      
      <div>
        <label className="block text-xs font-semibold uppercase mb-1">Parent Name</label>
        <input type="text" {...register("parentName", { required: true })} className="w-full border p-2 text-sm rounded-lg outline-none focus:border-secondarySky" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase mb-1">Child Name</label>
          <input type="text" {...register("childName", { required: true })} className="w-full border p-2 text-sm rounded-lg" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase mb-1">Child Age</label>
          <input type="number" {...register("childAge", { required: true })} className="w-full border p-2 text-sm rounded-lg" />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase mb-1">Phone Number</label>
        <input type="tel" {...register("phone", { required: true })} className="w-full border p-2 text-sm rounded-lg" />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase mb-1">Select Course</label>
        <select {...register("course")} className="w-full border p-2 text-sm rounded-lg bg-white">
          <option>Mid Brain Activation</option>
          <option>Rubik's Cube Training</option>
          <option>Handwriting Improvement</option>
        </select>
      </div>

      <button type="submit" className="w-full bg-orangeAccent text-white py-3 rounded-lg font-bold text-sm tracking-wide shadow hover:bg-opacity-95 transition">
        CONFIRM FREE DEMO
      </button>
    </form>
  );
}