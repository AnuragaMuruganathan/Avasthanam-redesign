import type { Metadata } from "next";
import { legal } from "@/content/pages";
import { LegalTemplate } from "@/components/templates/LegalTemplate";

export const metadata: Metadata = {
  title: legal.terms.seo.title,
  description: legal.terms.seo.description,
  alternates: { canonical: "/terms-and-condition" },
};

export default function Page() {
  return <LegalTemplate page={legal.terms} />;
}
