import { EditorialPage } from "@/components/pages/editorial-page";
import { pages } from "@/content/pages";
import { createPageMetadata } from "@/lib/metadata";

const content = pages.services;

export const metadata = createPageMetadata({
  title: content.label,
  description: content.description,
  path: "/services",
  image: content.image.path,
});

export default function Page() {
  return <EditorialPage content={content} />;
}
