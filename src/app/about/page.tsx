import { EditorialPage } from "@/components/pages/editorial-page";
import { pages } from "@/content/pages";
import { createPageMetadata } from "@/lib/metadata";

const content = pages.about;

export const metadata = createPageMetadata({
  title: content.label,
  description: content.description,
  path: "/about",
  image: content.image.path,
});

export default function Page() {
  return <EditorialPage content={content} />;
}
