import { ContactPage } from "@/components/pages/contact/contact-page";
import { contactImage, contactPage } from "@/content/contact";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: contactPage.title,
  description: contactPage.description,
  path: "/contact",
  image: contactImage.path,
});

export default function Page() {
  return <ContactPage />;
}
