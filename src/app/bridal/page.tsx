import { BridalPage } from "@/components/pages/bridal/bridal-page";
import { bridalHero, bridalPage } from "@/content/bridal";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: bridalPage.title,
  description: bridalPage.description,
  path: "/bridal",
  image: bridalHero.path,
});

export default function Page() {
  return <BridalPage />;
}
