export type HandbookEvidenceCategory = {
  title: string;
  items: string[];
};

export type HandbookStep = {
  n: string;
  title: string;
  body: string;
};

export type HandbookUnitGroup = {
  title: string;
  note?: string;
};

export type HandbookData = {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  heroKicker: string;
  heroIntro: string;
  heroNote: string;
  pathwayLabel: string;
  audience: string[];
  experience: string[];
  steps: HandbookStep[];
  unitSummary: {
    total: string;
    core: string;
    elective: string;
    groups: HandbookUnitGroup[];
    note: string;
  };
  evidence: HandbookEvidenceCategory[];
  pricing: string[];
  importantNotice: string[];
  handbookPdf: {
    href: string;
    label: string;
    fileName: string;
  };
  metaTitle: string;
  metaDescription: string;
};

export const HANDBOOKS: HandbookData[] = [
  {
    slug: "diploma-building-construction",
    code: "CPC50220",
    title: "Diploma of Building and Construction (Building)",
    shortTitle: "Diploma of Building & Construction (Building)",
    heroKicker: "RPL Candidate Handbook",
    heroIntro:
      "Turn your building and construction management experience into a nationally recognised qualification through Recognition of Prior Learning (RPL). No classrooms. No exams. Remote process.",
    heroNote:
      "Typical timeframe: 4–6 weeks after your portfolio is ready. Can be extended to 3 months case by case.",
    pathwayLabel: "RPL pathway",
    audience: [
      "Site managers and supervisors",
      "Construction project managers",
      "Licensed tradespeople stepping up into building/construction management",
      "Owner-builders or subcontracting managers with building/construction experience",
    ],
    experience: [
      "Managing building or construction projects",
      "Reading and working from plans and specifications",
      "Supervising trades and site operations",
      "Managing WHS, quality, budgets, and schedules",
    ],
    steps: [
      {
        n: "01",
        title: "Free preliminary assessment",
        body: "We review your experience and confirm whether CPC50220 RPL is a suitable pathway to explore.",
      },
      {
        n: "02",
        title: "Gather your evidence (we help)",
        body: "A case manager helps you identify and organise the right evidence from your real work.",
      },
      {
        n: "03",
        title: "Assessor review + competency conversation",
        body: "An independent RTO assessor reviews your portfolio and may hold a competency conversation to confirm your knowledge.",
      },
      {
        n: "04",
        title: "Get qualified",
        body: "If the RTO is satisfied, the qualification is issued by the RTO.",
      },
    ],
    unitSummary: {
      total: "27 units",
      core: "24 core",
      elective: "3 elective",
      groups: [
        { title: "Codes, standards, and legislation" },
        { title: "Plans, specifications, and estimating" },
        { title: "Site management and supervision" },
        { title: "Contracts and finance" },
        { title: "WHS and environmental requirements" },
      ],
      note: "For the full unit list and current packaging, the independent RTO confirms against training.gov.au.",
    },
    evidence: [
      {
        title: "Identity and work history",
        items: ["Photo ID", "Resume / work history", "ABN/ACN details (if applicable)"],
      },
      {
        title: "Workplace and site evidence",
        items: [
          "Contracts, scopes of work, project plans/schedules",
          "Site diaries, meeting minutes, SWMS, toolbox talks",
          "Correspondence showing your role",
        ],
      },
      {
        title: "Technical and compliance evidence",
        items: [
          "Plans/specifications you worked from",
          "Estimates, quotes, variations, budgets",
          "Permits/approvals evidence (where applicable)",
        ],
      },
      {
        title: "Photos and videos",
        items: [
          "Photos/videos of sites, stages of work, and your supervision/management role",
          "Short notes explaining what is shown and your responsibility",
        ],
      },
      {
        title: "Third-party support",
        items: [
          "Supervisor/client references or verification",
          "Statutory declarations (where appropriate)",
        ],
      },
      {
        title: "Previous training and licences",
        items: ["Trade certificates, White Card, licences, prior statements of attainment"],
      },
    ],
    pricing: [
      "Competitive pricing",
      "Flexible payment plans / instalments available",
      "Exact fees are confirmed before enrolment",
      "10-day cooling-off period",
    ],
    importantNotice: [
      "This handbook is an informational guide only. It is not an enrolment offer and not a guarantee of any outcome.",
      "Recognition of Prior Learning (RPL) is assessed by an independent Registered Training Organisation (RTO). The RTO confirms training.gov.au status, packaging, fees, and outcomes.",
      "Skills Connect helps you prepare and organise your evidence portfolio.",
    ],
    handbookPdf: {
      href: "/handbooks/cpc50220-candidate-handbook.pdf",
      label: "Download candidate handbook (PDF)",
      fileName: "CPC50220-candidate-handbook.pdf",
    },
    metaTitle: "CPC50220 Diploma of Building and Construction (Building) RPL | Skills Connect",
    metaDescription:
      "RPL pathway for CPC50220 Diploma of Building and Construction (Building). Remote, no classrooms or exams. Check eligibility and download the candidate handbook.",
  },
];

export function getHandbookBySlug(slug: string): HandbookData | undefined {
  return HANDBOOKS.find((h) => h.slug === slug);
}
