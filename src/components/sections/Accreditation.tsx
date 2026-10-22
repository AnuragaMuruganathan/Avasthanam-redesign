import Image from "next/image";
import Link from "next/link";
import { useId } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";

const badges = [
  { src: "/assets/images/Certifications/seals/IYT4.webp", alt: "IYS International Yoga School seal" },
  { src: "/assets/images/Certifications/seals/IYT50.webp", alt: "IYT Kriya 50 hours seal" },
  { src: "/assets/images/Certifications/seals/IYT100.webp", alt: "IYT 100 hours seal" },
  { src: "/assets/images/Certifications/seals/IYT200.webp", alt: "IYT 200 hours seal" },
  { src: "/assets/images/Certifications/seals/IYT300.webp", alt: "IYT 300 hours seal" },
  { src: "/assets/images/Certifications/seals/IYT500.webp", alt: "IYT 500 hours seal" },
  { src: "/assets/images/Certifications/seals/IYT1500.webp", alt: "EIYT 1500 hours experienced teacher seal" },
];

export function Accreditation({ tone = "bg" }: { tone?: "bg" | "surface" }) {
  const id = useId();
  const tile = tone === "bg" ? "bg-surface" : "bg-bg";
  return (
    <section aria-labelledby={id} className={tone === "bg" ? "bg-bg" : "bg-surface"}>
      <div className="wrap px-gutter py-10 md:py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 id={id} className="t-h2 lg:col-span-7" data-reveal>
            A registered IYO yoga school
          </h2>
          <div className="lg:col-span-5" data-reveal>
            <p className="measure t-body">
              Certified by the International Yoga Organisation, Karnataka, India, as International Yoga School{" "}
              <span className="font-semibold">{site.registration}</span> — authorised to run certified teacher trainings.
            </p>
            <Link href="/affiliations" className="group mt-4 inline-flex min-h-11 items-center gap-2 t-small font-semibold hover:text-kumkum">
              See our certificates
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Four to a row on phones (4 + 3, centred), all seven in one row on wide screens. Whole seals, never cropped. */}
        <ul className="mt-8 flex flex-wrap justify-center gap-3 md:mt-10">
          {badges.map((b) => (
            <li
              key={b.src}
              className={`relative aspect-square basis-[calc((100%-2.25rem)/4)] lg:basis-[calc((100%-4.5rem)/7)] ${tile}`}
              data-reveal
            >
              <Image src={b.src} alt={b.alt} fill sizes="(min-width: 1024px) 14vw, 25vw" className="object-contain p-1.5 mix-blend-multiply sm:p-2.5" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
