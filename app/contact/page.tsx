import type { Metadata } from "next";
import { Contact } from "@/components/colostrum/Contact";

export const metadata: Metadata = {
  title: "Contact Us | Jay Bhavani Dairy",
  description: "Get in touch with Jay Bhavani Dairy for inquiries about our premium colostrum products.",
};

export default function ContactPage() {
  return (
    <div className="w-full">
      <Contact />
    </div>
  );
}
