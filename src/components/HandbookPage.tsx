import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  FileCheck2,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import type { HandbookData } from "@/lib/handbook-data";
import { EMAIL, EMAIL_HREF, PHONE, PHONE_HREF, QUIZ_HREF } from "@/lib/contact";

export function HandbookPage({ data }: { data: HandbookData }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader ctaHref={QUIZ_HREF} ctaLabel="Free skills assessment" ctaExternal={false} />

      <section className="bg-hero-gradient text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
          <p className="text-sm text-primary-foreground/70">
            <Link href="/resources" className="hover:text-primary-foreground hover:underline">
              Resources
            </Link>
            <span className="mx-2">/</span>
            <span>{data.code}</span>
          </p>
          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide">
            <FileCheck2 className="size-3.5" />
            {data.heroKicker}
          </span>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
            {data.code} {data.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-primary-foreground/80">{data.heroIntro}</p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-primary-foreground/15 bg-primary-foreground/5 px-4 py-2 text-sm text-primary-foreground/85">
            <Clock className="size-4 text-accent" />
            <span>{data.heroNote}</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="hero" size="xl" asChild>
              <Link href={QUIZ_HREF}>
                Free skills assessment
                <ArrowRight />
              </Link>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <Link href="/book">
                Book a consult
                <ArrowRight />
              </Link>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href={data.handbookPdf.href} download={data.handbookPdf.fileName}>
                <Download className="size-4" />
                {data.handbookPdf.label}
              </a>
            </Button>
          </div>
          <p className="mt-4 text-xs text-primary-foreground/60">
            Informational guide only. Not an enrolment offer or guarantee of outcome.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <p className="section-eyebrow">Who this is for</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Built for experienced building professionals
            </h2>
            <p className="mt-4 text-muted-foreground">
              This RPL pathway is designed for people already doing the work who need the
              qualification recognised formally.
            </p>
            <ul className="mt-6 space-y-3.5">
              {data.audience.map((item) => (
                <li key={item} className="flex gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card p-7 shadow-card lg:self-start">
            <h3 className="text-lg font-semibold">Relevant experience may include</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              You don&apos;t need every item — the RTO assessor confirms what evidence maps to each unit.
            </p>
            <ul className="mt-5 space-y-3.5">
              {data.experience.map((item) => (
                <li key={item} className="flex gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="section-eyebrow">How RPL works</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Four steps from experience to qualification
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            We help you prepare the portfolio. An independent RTO assessor reviews it and makes the
            final competency decision.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {data.steps.map((step) => (
              <div key={step.n} className="rounded-xl border border-border bg-card p-6 shadow-card">
                <span className="font-display text-3xl font-bold text-accent">{step.n}</span>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="section-eyebrow">Qualification structure</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">What the qualification covers</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-xl border border-border bg-card p-7 shadow-card">
              <p className="text-sm font-semibold text-muted-foreground">{data.code} summary</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <span className="rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-foreground">
                  {data.unitSummary.total}
                </span>
                <span className="rounded-full bg-secondary px-4 py-2 text-sm font-medium">
                  {data.unitSummary.core}
                </span>
                <span className="rounded-full bg-secondary px-4 py-2 text-sm font-medium">
                  {data.unitSummary.elective}
                </span>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">{data.unitSummary.note}</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-7 shadow-card">
              <h3 className="text-lg font-semibold">Core areas covered</h3>
              <ul className="mt-5 space-y-3.5">
                {data.unitSummary.groups.map((group) => (
                  <li key={group.title} className="flex gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span>{group.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-eyebrow">Evidence checklist</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">What to prepare</h2>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                Use this as a practical checklist. You don&apos;t need everything before you start — we
                help you identify the strongest evidence first.
              </p>
            </div>
            <Button variant="outline" asChild>
              <a href={data.handbookPdf.href} download={data.handbookPdf.fileName}>
                <Download className="size-4" />
                Download handbook PDF
              </a>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {data.evidence.map((category) => (
              <div key={category.title} className="rounded-xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-base font-semibold">{category.title}</h3>
                <ul className="mt-4 space-y-3">
                  {category.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded border border-accent/40 bg-accent/10">
                        <CheckCircle2 className="size-3 text-accent" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-7 shadow-card">
            <p className="section-eyebrow">Pricing</p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Clear fees before you enrol</h2>
            <ul className="mt-6 space-y-3.5">
              {data.pricing.map((item) => (
                <li key={item} className="flex gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              For exact fees and current packaging, the independent RTO confirms details before enrolment.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-7 shadow-card">
            <p className="section-eyebrow">Important notice</p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">What this guide is (and isn&apos;t)</h2>
            <div className="mt-6 space-y-4">
              {data.importantNotice.map((item) => (
                <div key={item} className="flex gap-3 text-sm text-muted-foreground">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-card sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <p className="section-eyebrow">Next step</p>
                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                  Check if {data.code} RPL is the right fit
                </h2>
                <p className="mt-4 max-w-2xl text-muted-foreground">
                  Start with a free skills assessment. We&apos;ll review your experience, explain the
                  evidence you&apos;ll need, and confirm the next step before any enrolment decision.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button variant="hero" size="xl" asChild>
                    <Link href={QUIZ_HREF}>
                      Start free skills assessment
                      <ArrowRight />
                    </Link>
                  </Button>
                  <Button variant="outline" size="xl" asChild>
                    <a href={data.handbookPdf.href} download={data.handbookPdf.fileName}>
                      <Download className="size-4" />
                      Download handbook
                    </a>
                  </Button>
                </div>
              </div>
              <div className="rounded-xl border border-border bg-background p-6">
                <p className="font-semibold">Contact Skills Connect</p>
                <div className="mt-4 space-y-3 text-sm">
                  <a href={PHONE_HREF} className="flex items-center gap-3 text-muted-foreground hover:text-foreground">
                    <Phone className="size-4 text-accent" />
                    {PHONE}
                  </a>
                  <a href={EMAIL_HREF} className="flex items-center gap-3 text-muted-foreground hover:text-foreground">
                    <BookOpen className="size-4 text-accent" />
                    {EMAIL}
                  </a>
                  <p className="flex gap-3 text-muted-foreground">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span>Suite 11, 41–45 Rickard Road, Bankstown NSW 2200</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
