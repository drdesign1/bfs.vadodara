import Hero from "@/components/Hero";
import CoursesSection from "@/components/CoursesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import BeforeAfter from "@/components/BeforeAfter";
import HowWeWork from "@/components/HowWeWork";
import Testimonials from "@/components/Testimonials";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <CoursesSection />
      <WhyChooseUs />
      <BeforeAfter />
      <HowWeWork />
      <Testimonials />
      
      <section id="contact" className="py-20 px-4 bg-white max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-primaryBlue">Get In Touch With Us</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Visit our center or fill out the form to secure a completely free learning framework evaluation seat for your child.
          </p>
          <div className="space-y-2 text-sm text-slate-700">
            <p><strong>📍 Address:</strong> FF-17-B, Pujer Complex, Subhanpura, Vadodara, Gujarat</p>
            <p><strong>📞 Phone:</strong> +91 94286 92539</p>
            <p><strong>⏰ Business Hours:</strong> Monday – Saturday: 10:00 AM – 7:00 PM</p>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}