import { RPL_GUIDES } from "@/lib/rpl-guides";

export type ViewContentCategory = "RPL" | "Licensing" | "Skills Assessment";

export type ViewContentInfo = {
  content_name: string;
  content_category: ViewContentCategory;
  content_ids?: string[];
};

const GUIDE_BY_SLUG = new Map(RPL_GUIDES.map((guide) => [guide.slug, guide]));

function categoryForIndustry(industry: string): ViewContentCategory {
  return industry === "Skills Assessment" ? "Skills Assessment" : "RPL";
}

/**
 * Maps an in-app route to Meta ViewContent parameters using existing site data.
 * Returns null for pages that are not trade, qualification, guide, licensing
 * or skills-assessment content views.
 */
export function getViewContent(pathname: string, hash = ""): ViewContentInfo | null {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";

  // Licensing and skills-assessment directories live as sections on /resources.
  if (cleanPath === "/resources") {
    if (hash === "#licence-forms") {
      return {
        content_name: "State Contractor Licensing",
        content_category: "Licensing",
      };
    }
    if (hash === "#migration-forms") {
      return {
        content_name: "Skills Assessment",
        content_category: "Skills Assessment",
      };
    }
    if (hash === "#rpl-evidence-guides") {
      return {
        content_name: "RPL evidence portfolio guides",
        content_category: "RPL",
      };
    }
    return { content_name: "Resources", content_category: "RPL" };
  }

  // Guide detail pages: /rpl-evidence-guides/<slug>
  if (cleanPath.startsWith("/rpl-evidence-guides/")) {
    const slug = cleanPath.slice("/rpl-evidence-guides/".length);
    if (slug.includes("/")) return null;
    const guide = GUIDE_BY_SLUG.get(slug);
    if (!guide) return null;
    return {
      content_name: `${guide.trade} RPL Evidence Portfolio Guide`,
      content_category: categoryForIndustry(guide.industry),
      content_ids: [guide.slug],
    };
  }

  if (cleanPath === "/rpl-evidence-guides") {
    return { content_name: "RPL evidence portfolio guides", content_category: "RPL" };
  }

  // Reading guides / overview pages (no slug available).
  if (cleanPath === "/rpl-readiness") {
    return { content_name: "RPL Readiness Guide", content_category: "RPL" };
  }
  if (cleanPath === "/visa-readiness") {
    return { content_name: "Visa Readiness Guide", content_category: "Skills Assessment" };
  }
  if (cleanPath === "/services") {
    return { content_name: "Services", content_category: "RPL" };
  }

  // Top-level trade / qualification pathway pages use the guide slug.
  const slug = cleanPath.replace(/^\//, "");
  if (!slug || slug.includes("/")) return null;
  const guide = GUIDE_BY_SLUG.get(slug);
  if (!guide) return null;
  return {
    content_name: guide.trade,
    content_category: categoryForIndustry(guide.industry),
    content_ids: [guide.slug],
  };
}
