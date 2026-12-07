import { PortfolioPage } from "@/components/pages/portfolio/portfolio-page";
import { portfolioDescription, portfolioHero } from "@/content/portfolio";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Portfolio",
  description: portfolioDescription,
  path: "/portfolio",
  image: portfolioHero.path,
});

export default function Page() {
  return <PortfolioPage />;
}
