import { AboutPage } from "@/components/pages/about/about-page";
import { about, aboutImages } from "@/content/about";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: about.title,
  description: about.description,
  path: "/about",
  image: aboutImages.portrait.path,
});

export default function Page() {
  return <AboutPage />;
}
