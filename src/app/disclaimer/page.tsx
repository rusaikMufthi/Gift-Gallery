import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata = buildMetadata({
  title: "Disclaimer",
  description: "Important information about the content on Gift Gallery.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      slug="disclaimer"
      updated="1 July 2026"
      intro="Please read this disclaimer carefully before using Gift Gallery."
      sections={[
        {
          heading: "General information only",
          body: [
            "The content on Gift Gallery is provided for general information purposes only. While we strive to keep information accurate and up to date, we make no warranties of any kind about the completeness, accuracy or reliability of the content.",
          ],
        },
        {
          heading: "Pricing and availability",
          body: [
            "Prices, availability and product details are set by the merchants and may change at any time. Always confirm the latest details on the merchant's website before purchasing.",
          ],
        },
        {
          heading: "External links",
          body: [
            "Our site contains links to third-party websites. We are not responsible for the content, policies or practices of those sites. Your use of any linked site is at your own risk.",
          ],
        },
      ]}
    />
  );
}
