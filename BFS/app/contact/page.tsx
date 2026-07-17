import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="py-16 max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-primaryBlue">Contact Center Management</h1>
        <p className="text-slate-600">Reach out or schedule a live dynamic assessment appointment at our physical academy facility.</p>
        <div className="text-sm text-slate-700 space-y-2 pt-4">
          <p><strong>📍 Address:</strong> FF-17-B, Pujer Complex, Subhanpura, Vadodara, Gujarat</p>
          <p><strong>📞 Phone:</strong> +91 94286 92539</p>
          <p><strong>📸 Instagram:</strong> @brain.fitness.studio</p>
        </div>
      </div>
      <ContactForm />
    </div>
  );
}