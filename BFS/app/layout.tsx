import type { Metadata } from "next";
import "./global.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Brain Fitness Studio Vadodara | Mid Brain Activation, Rubik's Cube & Handwriting Improvement",
  description: "Brain Fitness Studio Vadodara offers Mid Brain Activation, Rubik's Cube Training and Handwriting Improvement courses for children to improve memory, focus, and confidence.",
  keywords: ["Brain Fitness Studio Vadodara", "Mid Brain Activation Vadodara", "Brain Development Classes", "Rubik Cube Classes Vadodara", "Handwriting Improvement Classes"],
  openGraph: {
    title: "Brain Fitness Studio Vadodara",
    description: "Unlock Your Child's Hidden Potential with premium brain development courses.",
    url: "https://brainfitnessstudio.com",
    siteName: "Brain Fitness Studio",
    locale: "en_IN",
    type: "website",
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Brain Fitness Studio",
    "image": "https://brainfitnessstudio.com/hero-kids.webp",
    "telephone": "+91 94286 92539",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "FF-17-B, Pujer Complex, Subhanpura",
      "addressLocality": "Vadodara",
      "addressRegion": "Gujarat",
      "postalCode": "390023",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "22.3218",
      "longitude": "73.1610"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "10:00",
      "closes": "19:00"
    }
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld-json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}