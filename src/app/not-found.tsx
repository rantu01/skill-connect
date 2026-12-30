import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardList, HelpCircle, Mail } from "lucide-react";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found | Skills Connect",
  robots: { index: false },
};

const popularPages = [
  {
    title: "RPL Evidence Guides",
    body: "See exactly what evidence you need for your trade.",
    href: "/rpl-evidence-guides",
    icon: ClipboardList,
  },
  {
    title: "Check if you qualify",
    body: "Answer a few questions and see where you stand in 60 seconds.",
    href: "/skills-check",
    icon: HelpCircle,
  },
  {
    title: "Contact us",
    body: "Talk to the team about your experience and options.",
    href: "/contact",
    icon: Mail,
  },
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="relative overflow-hidden bg-hero-gradient text-primary-foreground">
        <div className="relative mx-auto flex min-h-[620px] max-w-6xl items-center px-6 py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              404 — PAGE NOT FOUND
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
              This page <span className="text-accent">couldn&apos;t be found</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 sm:text-xl">
              The page you&apos;re looking for may have moved or no longer exists. Your
              experience still counts — let&apos;s get you back on track.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="hero" size="xl" asChild>
                <Link href="/">Back to homepage →</Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link href="/services">Explore our services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="section-eyebrow">POPULAR PAGES</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Popular pages</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {popularPages.map(({ title, body, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group rounded-xl border border-border bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-lg icon-pop bg-accent-gradient text-accent-foreground transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
