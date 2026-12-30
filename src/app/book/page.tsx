import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { HubSpotBooking } from "@/components/HubSpotBooking";

export const metadata: Metadata = {
  title: "Book a free skills audit | Skills Connect",
  description:
    "Book a free skills audit with a Skills Connect consultant at a time that suits you.",
};

export default function BookPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="relative overflow-hidden bg-hero-gradient px-6 py-20 text-primary-foreground sm:py-28">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold tracking-wide uppercase">Book online</span>
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">Book your free skills audit</h1>
          <p className="mt-6 max-w-2xl text-lg text-primary-foreground/80">
            Choose a time that suits you. The calendar shows only times the consultant has available, and your confirmed booking is saved directly into the calendar. 30-min consultation.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-xl border border-border bg-card p-4 shadow-card sm:p-6">
            <HubSpotBooking />
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
