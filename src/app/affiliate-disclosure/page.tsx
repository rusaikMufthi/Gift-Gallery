import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata = buildMetadata({
  title: "Affiliate Disclosure",
  description:
    "Gift Gallery earns affiliate commissions. Here's how it works and what it means for you.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <LegalPage
      title="Affiliate Disclosure"
      slug="affiliate-disclosure"
      updated="1 July 2026"
      intro="Transparency matters to us. Here's how Gift Gallery makes money."
      sections={[
        {
          heading: "Our affiliate relationships",
          body: [
            "Gift Gallery participates in various affiliate marketing programmes. This means we may earn a commission when you click certain links on our site and make a purchase on a partner merchant's website.",
          ],
        },
        {
          heading: "No extra cost to you",
          body: [
            "Affiliate commissions come at no additional cost to you. The price you pay is set by the merchant and is the same whether or not you use our links.",
          ],
        },
        {
          heading: "Our editorial independence",
          body: [
            "We curate and recommend products based on their merit, relevance and quality — not on commission rates. Affiliate relationships never dictate our recommendations.",
            "We never process payments ourselves. All purchases are completed securely on the merchant's own website.",
          ],
        },
      ]}
    />
  );
}
