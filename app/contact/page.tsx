import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact Me | Tanushka",
  description: "Send a message to Tanushka",
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <ContactSection isStandalone />
    </main>
  );
}
