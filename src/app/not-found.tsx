import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] flex-col justify-center bg-bg px-gutter py-section">
      <h1 className="t-display max-w-[14ch]">This path ends here.</h1>
      <p className="mt-6 max-w-[44ch] t-body">The page you were looking for has moved or no longer exists. Begin again from the start.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">Return home</Button>
        <Button href="/contact" variant="surface">
          Contact us
        </Button>
      </div>
    </section>
  );
}
