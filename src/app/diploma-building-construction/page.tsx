import { notFound } from "next/navigation";

import { HandbookPage } from "@/components/HandbookPage";
import { getHandbookBySlug } from "@/lib/handbook-data";

const data = getHandbookBySlug("diploma-building-construction");

export const metadata = {
  title: data?.metaTitle,
  description: data?.metaDescription,
};

export default function DiplomaBuildingConstructionPage() {
  if (!data) notFound();
  return <HandbookPage data={data} />;
}
