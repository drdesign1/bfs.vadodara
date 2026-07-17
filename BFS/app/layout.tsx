import type { Metadata } from "next";
import "./global.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: "Brain Fitness Studio Vadodara | Mid Brain Activation",
  description: "Brain Fitness Studio Vadodara offers Mid Brain Activation, Rubik's Cube Training and Handwriting Improvement courses."
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
