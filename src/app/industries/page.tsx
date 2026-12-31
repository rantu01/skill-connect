import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { RPL_BROAD_INDUSTRIES, countGuidesByBroadIndustry } from "@/lib/rpl-guides";

export const metadata = {
  title: "Industries | Skills Connect",
};

type SearchParams = {
  industry?: string;
};

export default async function IndustriesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const requested = typeof params.industry === "string" ? params.industry : "";
  const knownIndustries = RPL_BROAD_INDUSTRIES as readonly string[];
  // Unknown or missing values fall back to showing all industries.
  const isKnownIndustry = knownIndustries.includes(requested);
  const activeIndustry = isKnownIndustry ? requested : null;
  const industries = activeIndustry ? [activeIndustry] : knownIndustries;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="bg-hero-gradient text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
          <p className="section-eyebrow">Industries</p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">Industries we support</h1>
          <p className="mt-6 max-w-2xl text-lg text-primary-foreground/80">Our RPL pathways cover trades across multiple industries — find yours and get started.</p>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          {activeIndustry && (
            <p className="mb-8 text-sm text-muted-foreground">
              Showing the {activeIndustry} guides.{" "}
              <Link href="/industries" className="font-semibold text-accent hover:underline">
                Show all industries
              </Link>
            </p>
          )}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => {
              const count = countGuidesByBroadIndustry(ind);
              return (
                <Link
                  key={ind}
                  href={`/rpl-evidence-guides?industry=${encodeURIComponent(ind)}`}
                  className="group rounded-xl border border-border bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-accent-gradient text-accent-foreground">
                      <CheckCircle2 className="size-5" />
                    </div>
                    <div>
                      <p className="font-semibold">{ind}</p>
                      <p className="text-xs text-muted-foreground">{count} guide{count === 1 ? "" : "s"} available</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
