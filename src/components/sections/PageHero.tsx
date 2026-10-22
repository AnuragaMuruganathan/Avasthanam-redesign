import type { ReactNode } from "react";
import type { Fact, Img } from "@/content/types";
import { Photo } from "@/components/ui/Photo";
import { gridFor } from "@/lib/grid";

type Props = {
  title: string;
  lede: string;
  image?: Img;
  facts?: Fact[];
  actions?: ReactNode;
  /** Shorter hero for reading and utility pages. */
  compact?: boolean;
};

/** Short titles take the display step; longer ones the h2 step, so every title sets on two or three lines. */
const titleStep = (title: string) => (title.length > 18 ? "t-h2" : "t-display");

function Facts({ facts }: { facts: Fact[] }) {
  // Two across on phones, then all in one row when there are three or four; five go 3 + 2.
  const across: Record<number, string> = { 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" };
  const g = facts.length === 5 ? gridFor(5) : { grid: across[facts.length] ?? "", item: () => "" };
  return (
    <dl className={`mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink/15 pt-6 ${g.grid}`} data-reveal>
      {facts.map((f, i) => (
        <div key={f.label} className={g.item(i)}>
          <dt className="t-small text-muted">{f.label}</dt>
          <dd className="mt-1 t-body font-semibold">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Inner-page opening: the title, lede, actions and key facts as one block on the left, one photograph to the right edge. */
export function PageHero({ title, lede, image, facts, actions, compact }: Props) {
  if (!image)
    return (
      <section className="bg-bg">
        <div className="wrap px-gutter pb-12 pt-10 md:pb-16 md:pt-16">
          <h1 className={`${titleStep(title)} max-w-[16ch]`} data-reveal>
            {title}
          </h1>
          <p className="mt-6 measure t-lede" data-reveal>
            {lede}
          </p>
          {actions && <div className="mt-8 flex flex-wrap gap-3" data-reveal>{actions}</div>}
          {facts && facts.length > 0 && <Facts facts={facts} />}
        </div>
      </section>
    );
  return (
    <section
      className={`grid bg-bg lg:grid-cols-12 ${
        compact ? "lg:min-h-[min(64svh,44rem)]" : "lg:min-h-[min(calc(100svh-var(--header-h)-var(--offer-h)),56rem)]"
      }`}
    >
      <div className="flex flex-col justify-center px-gutter pb-10 pt-8 lg:col-span-7 lg:py-14 lg:pr-inner">
        <h1 className={`${titleStep(title)} max-w-[14ch]`} data-reveal>
          {title}
        </h1>
        <p className="mt-6 measure t-lede" data-reveal>
          {lede}
        </p>
        {actions && <div className="mt-8 flex flex-wrap gap-3" data-reveal>{actions}</div>}
        {facts && facts.length > 0 && <Facts facts={facts} />}
      </div>
      <div className="relative min-h-[60svh] overflow-hidden lg:col-span-5 lg:min-h-0">
        <Photo
          img={image}
          fill
          eager
          quality={82}
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="motion-safe:animate-[kenburns_18s_ease-out_both]"
        />
      </div>
    </section>
  );
}
