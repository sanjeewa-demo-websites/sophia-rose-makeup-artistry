import { site } from "@/content/site";

export function Wordmark() {
  return (
    <span className="inline-flex flex-col items-center text-ink">
      <span className="font-display text-[clamp(2.25rem,6vw,4rem)] font-medium leading-none tracking-[-0.04em]">
        {site.artistName}
      </span>
      <span className="mt-3 text-[0.65rem] font-semibold uppercase tracking-[0.28em]">
        {site.descriptor}
      </span>
    </span>
  );
}
