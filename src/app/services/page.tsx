import { ServicesPage } from "@/components/pages/services/services-page";
import { serviceHero, servicePage } from "@/content/services";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: servicePage.title,
  description: servicePage.description,
  path: "/services",
  image: serviceHero.path,
});

export default function Page() {
  return <ServicesPage />;
}
