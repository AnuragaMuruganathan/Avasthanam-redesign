import { Button } from "@/components/ui/Button";

type Props = { sentence?: string; word?: string; href?: string };

/**
 * The one call to action at the end of a page: the page's own sentence as a headline and a single
 * button. Only the button is a link, so its accessible name stays short.
 */
export function CtaBand({
  sentence = "Tell us which path calls you. We'll help you choose dates, room and programme.",
  word = "Apply",
  href = "/contact",
}: Props) {
  return (
    <section aria-label={`${word} now`} className="bg-kumkum text-white">
      <div className="wrap flex flex-col gap-8 px-gutter py-10 md:flex-row md:items-end md:justify-between md:gap-12 md:py-12">
        <p className="max-w-[34ch] t-sub">{sentence}</p>
        <Button href={href} variant="light" className="shrink-0 self-start md:self-auto">
          {word} now
        </Button>
      </div>
    </section>
  );
}
