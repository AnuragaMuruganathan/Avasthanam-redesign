import type { Metadata } from "next";
import { legal } from "@/content/pages";
import { LegalTemplate } from "@/components/templates/LegalTemplate";

export const metadata: Metadata = {
  title: legal.privacy.seo.title,
  description: legal.privacy.seo.description,
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return <LegalTemplate page={legal.privacy} />;
}
