import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Skills Connect",
  description:
    "Book a free skills audit or request a callback from a Skills Connect consultant.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
