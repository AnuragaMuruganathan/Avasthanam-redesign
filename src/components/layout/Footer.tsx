import Link from "next/link";
import { cacheLife } from "next/cache";
import { footerLinks, site } from "@/content/site";

// Footer links are 44px tall on touch screens and compact where there is a mouse.
const link = "inline-flex min-h-11 items-center hover:text-gold active:text-gold lg:min-h-0 lg:py-1";
const label = "t-small font-medium text-on-night-muted";

/** The year is fixed per build and revalidates with the cache, so the footer can stay prerendered. */
async function Year() {
  "use cache";
  // The year only changes once a year; the default profile would regenerate every page every 15 minutes.
  cacheLife("max");
  return <>{new Date().getFullYear()}</>;
}

/** Information only: where to find us and where to go. Each page's CtaBand carries the call to action. */
export function Footer() {
  return (
    <footer className="bg-night text-on-night">
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-10 px-gutter pb-8 pt-12 lg:grid-cols-12 lg:pt-14">
        <div className="col-span-2 lg:col-span-3">
          <p className="max-w-[14ch] t-h3 font-bold">Come and rest in your own nature.</p>
          <p className="mt-3 t-small text-on-night-muted">Kundalini and Kriya yoga in Ubud, Bali.</p>
        </div>

        <div className="col-span-2 min-w-0 lg:col-span-3">
          <h2 className={label}>Visit</h2>
          <address className="mt-2 grid justify-items-start not-italic t-small">
            <span className="py-1">{site.address}</span>
            <a href={site.phoneHref} className={link}>
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className={link}>
              {site.email}
            </a>
          </address>
        </div>

        <div className="col-span-2 min-w-0 lg:col-span-4">
          <h2 className={label}>Explore</h2>
          {/* One list in two columns, so the rows can't drift apart when a label is long. */}
          <ul className="mt-2 gap-x-8 t-small sm:columns-2">
            {footerLinks.map((l) => (
              <li key={l.href} className="break-inside-avoid">
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 min-w-0">
          <h2 className={label}>Follow</h2>
          <ul className="mt-2 flex flex-wrap gap-x-8 t-small lg:grid">
            {site.social.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener" className={link}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right padding keeps the last link clear of the floating WhatsApp button. */}
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-white/10 px-gutter py-1 pr-20 text-[0.8125rem] font-normal text-on-night-muted">
        <p>
          © <Year /> {site.name} · IYO registered school {site.registration}
        </p>
        <p className="flex gap-6">
          <Link href="/terms-and-condition" className="inline-flex min-h-10 items-center hover:text-on-night">
            Terms & conditions
          </Link>
          <Link href="/privacy-policy" className="inline-flex min-h-10 items-center hover:text-on-night">
            Privacy policy
          </Link>
        </p>
      </div>
    </footer>
  );
}
