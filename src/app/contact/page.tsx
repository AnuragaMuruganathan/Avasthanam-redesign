import type { Metadata } from "next";
import { contact } from "@/content/pages";
import { site } from "@/content/site";
import { ContactForm } from "@/components/sections/ContactForm";
import { MapEmbed } from "@/components/pages/MapEmbed";
import { Photo } from "@/components/ui/Photo";
import { WhatsAppIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: contact.seo.title,
  description: contact.seo.description,
  alternates: { canonical: "/contact" },
};

const mapsLink = "https://maps.google.com/?q=Avasthanam+Ubud+Bali";

export default function ContactPage() {
  const channels = [
    { label: "WhatsApp", value: site.phone, href: site.whatsapp },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Visit", value: site.address, href: mapsLink },
  ];
  return (
    <>
      <section className="bg-bg px-gutter pb-section pt-10 md:pt-16">
        <div className="wrap">
          <h1 className="t-display" data-reveal>
            {contact.title}
          </h1>
          <p className="mt-6 measure-narrow t-lede" data-reveal>
            {contact.lede}
          </p>
          {/* Both columns start on the same line under the title. */}
          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <h2 className="t-h3 font-bold">Reach us directly</h2>
              <ul className="mt-6 grid gap-6">
                {channels.map((c) => (
                  <li key={c.label} data-reveal>
                    <p className="t-small text-muted">{c.label}</p>
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener"
                      className="mt-1 inline-flex min-h-11 items-center gap-2 break-all t-h3 font-semibold hover:text-kumkum"
                    >
                      {c.label === "WhatsApp" && <WhatsAppIcon className="size-6 shrink-0 text-whatsapp" />}
                      {c.value}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden lg:block" data-reveal>
                <Photo img={contact.image} fill sizes="40vw" />
              </div>
            </div>
            <div className="lg:col-span-7" data-reveal>
              <h2 className="mb-6 t-h3 font-bold">Send us a message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Map" className="h-[60svh] bg-surface">
        <MapEmbed src={contact.mapEmbed} href={mapsLink} title="Avasthanam on Google Maps" />
      </section>
    </>
  );
}
