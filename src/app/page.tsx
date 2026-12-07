import { Wordmark } from "@/components/brand/wordmark";
import { Container } from "@/components/ui/container";
import { site } from "@/content/site";

export default function Home() {
  return (
    <main id="home" className="grid min-h-dvh place-items-center py-16">
      <Container className="text-center">
        <Wordmark />
        <div className="mx-auto my-10 h-px w-20 bg-mocha/60" aria-hidden="true" />
        <p className="font-display text-3xl font-medium italic sm:text-4xl">{site.tagline}</p>
        <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-muted">
          A new experience is taking shape. Website foundation preview.
        </p>
      </Container>
    </main>
  );
}
