import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { EMAIL, EMAIL_HREF } from "@/lib/contact";

export const metadata = {
  title: "Terms & Conditions | Skills Connect",
};

const sections: { title: string; paragraphs: string[] }[] = [
  {
    title: "Consent",
    paragraphs: [
      "By accessing and/or using our Site, you agree to these terms of use. Please read these Terms and Conditions carefully and immediately cease using our Site if you do not agree to them.",
    ],
  },
  {
    title: "Variations",
    paragraphs: [
      "We may, at any time and at our discretion, vary these Terms by publishing the updated terms on our Site. We recommend you check our Site regularly to ensure you are aware of our current terms. Materials and information on this Site, including these Terms and our Privacy Policy, are subject to change without notice. We are not liable if any content is inaccurate or out-of-date.",
    ],
  },
  {
    title: "Licence to Use Our Site",
    paragraphs: [
      "We grant you a non-exclusive, royalty-free, revocable, worldwide, non-transferable licence to use our Site in accordance with these Terms. All other uses are prohibited without our prior written consent.",
    ],
  },
  {
    title: "Prohibited Conduct",
    paragraphs: [
      "You must not do or attempt to do anything that is unlawful, prohibited by any applicable laws, inappropriate, or which might bring us or our Site into disrepute. This includes but is not limited to: (a) Breaching an individual's privacy (e.g., uploading private information without consent); (b) Using our Site to defame, harass, threaten, menace, or offend; (c) Interfering with other users of our Site; (d) Tampering with, modifying, or transmitting viruses to our Site; (e) Sending unsolicited emails using our Site; or (f) Assisting or facilitating any of the above activities.",
    ],
  },
  {
    title: "Exclusion of Competitors",
    paragraphs: [
      "Competitors are prohibited from using our Site or its content in any manner that competes with our business.",
    ],
  },
  {
    title: "Information Disclaimer",
    paragraphs: [
      "The content on our Site is for general information purposes only and does not take into account your specific needs, objectives, or circumstances. We make no warranties about the accuracy, reliability, or completeness of the content.",
    ],
  },
  {
    title: "Intellectual Property Rights",
    paragraphs: [
      "Unless otherwise stated, we own or licence all intellectual property rights in our Site and its content. Your use of our Site does not grant any rights in our intellectual property. You must not: (a) Copy or reproduce any content without our permission; (b) Modify, distribute, or create derivative works from our content; or (c) Breach intellectual property laws through misuse of our content.",
    ],
  },
  {
    title: "User Content",
    paragraphs: [
      "You may upload or post content on our Site. By doing so, you grant us a worldwide, irrevocable, royalty-free licence to use, modify, and distribute your content. You warrant that your content does not infringe third-party rights or violate applicable laws. We reserve the right to remove user content at our discretion.",
    ],
  },
  {
    title: "Third-Party Links",
    paragraphs: [
      "Our Site may contain links to external websites. We are not responsible for the content of these websites and recommend you make your own investigations regarding their suitability.",
    ],
  },
  {
    title: "Discontinuance",
    paragraphs: [
      "We may discontinue our Site or exclude users at any time without notice. We are not liable for any losses arising from such actions.",
    ],
  },
  {
    title: "Warranties and Disclaimers",
    paragraphs: [
      "To the extent permitted by law, we make no warranties about our Site or its content, including that it will be accurate, uninterrupted, or free from viruses. You use our Site at your own risk.",
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      "To the maximum extent permitted by law, we are not liable for any loss or damage arising from your use of our Site or its content.",
    ],
  },
  {
    title: "Indemnity",
    paragraphs: [
      "You agree to indemnify us against any loss or damage resulting from your use of our Site or breach of these Terms.",
    ],
  },
  {
    title: "Termination",
    paragraphs: [
      "We may terminate these Terms at any time. Upon termination, any clauses intended to survive termination will remain in effect.",
    ],
  },
  {
    title: "Disputes",
    paragraphs: [
      "If a dispute arises, both parties will attempt to resolve it through good faith discussions. If unresolved, disputes may be referred to litigation in accordance with the laws of New South Wales (NSW).",
    ],
  },
  {
    title: "Jurisdiction",
    paragraphs: [
      "These Terms are governed by the laws of NSW. By using our Site, you submit to the jurisdiction of its courts.",
    ],
  },
  {
    title: "Candidate Declaration",
    paragraphs: [
      "I declare that the information provided is true and correct. I understand that providing false information may result in the cancellation of the Recognition of Prior Learning (RPL) process. I give consent for Skills Connect Consulting to collect, use, and disclose personal information as required. I confirm that the process has been explained to me, and I understand my rights and obligations during and after the RPL process. I acknowledge that Skills Connect Consulting is not an RTO and cannot issue Nationally Recognised Qualifications.",
    ],
  },
  {
    title: "Privacy Declaration",
    paragraphs: [
      "The information collected is solely for the purpose of facilitating the RPL process and will not be shared without consent. Partner RTOs may access this information for administrative purposes only.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="bg-hero-gradient text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
          <p className="section-eyebrow">Legal</p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">Terms &amp; Conditions</h1>
          <p className="mt-4 max-w-3xl text-base text-primary-foreground/80">Skills Connect Consulting</p>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-xl border border-border bg-card p-8 shadow-card">
            <p className="text-sm text-muted-foreground">
              Skills Connect Consulting is not a Registered Training Organisation (RTO) that delivers or assesses Nationally Recognised Qualifications. Skills Connect Consulting assists prospects, clients, and customers in recognizing their skills and converting those skills into qualifications through partnerships with RTOs.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              This website is operated by Skills Connect Consulting. It is available at: skillsconnect.au and may be accessible through other addresses or channels.
            </p>

            {sections.map((section) => (
              <div key={section.title} className="mt-8">
                <h2 className="text-base font-semibold text-foreground">{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-sm text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}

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
