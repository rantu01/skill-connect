import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { EMAIL, EMAIL_HREF } from "@/lib/contact";

export const metadata = {
  title: "Payment & Refund Policy | Skills Connect",
};

const refundPoints = [
  "Full payment of fees is required to initiate the RPL application process.",
  "Deposits are accepted but do not guarantee initiation of the process.",
  "Refunds are available within a 10-day cooling-off period or if the applicant is deemed ineligible by the RTO.",
  "Fees are non-refundable after the cooling-off period or if documentation is not provided within three months.",
  "Refunds will be processed within 20 calendar days of receiving a written request.",
];

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="bg-hero-gradient text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
          <p className="section-eyebrow">Legal</p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">Payment &amp; Refund Policy</h1>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-xl border border-border bg-card p-8 shadow-card">
            <div className="mt-8">
              <h2 className="text-base font-semibold text-foreground">Payment and Refund Policy</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {refundPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h2 className="text-base font-semibold text-foreground">Contact Information</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                For any inquiries, please contact: Skills Connect Consulting, Email:{" "}
                <a href={EMAIL_HREF} className="font-semibold text-accent hover:underline">{EMAIL}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
