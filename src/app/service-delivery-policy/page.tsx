import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { LEGAL_PAGES } from "@/data/legalPagesData";
import { createPageMetadata } from "@/lib/seo";

const spec = LEGAL_PAGES["service-delivery-policy"];
export const metadata = createPageMetadata({
  title: spec.seoTitle,
  description: spec.seoDescription,
  path: `/${spec.slug}`,
});
export default function Page() {
  return <LegalPageLayout title={spec.title} path={`/${spec.slug}`} eyebrow={spec.eyebrow} opening={spec.opening} sections={spec.sections} />;
}
