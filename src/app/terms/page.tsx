import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: "The terms that govern your use of Gift Gallery.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      slug="terms"
      updated="1 July 2026"
      intro="These Terms & Conditions govern your use of the Gift Gallery website."
      sections={[
        {
          heading: "Acceptance of terms",
          body: [
            "By accessing or using Gift Gallery, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use the site.",
          ],
        },
        {
          heading: "Use of the site",
          body: [
            "You agree to use Gift Gallery only for lawful purposes and in a way that does not infringe the rights of others or restrict their use of the site.",
          ],
        },
        {
          heading: "Intellectual property",
          body: [
            "All content on Gift Gallery, including text, graphics, logos and design, is our property or that of our licensors and is protected by applicable intellectual property laws.",
          ],
        },
        {
          heading: "Limitation of liability",
          body: [
            "To the fullest extent permitted by law, Gift Gallery shall not be liable for any indirect, incidental or consequential damages arising from your use of the site or any linked merchant website.",
          ],
        },
        {
          heading: "Changes to these terms",
          body: [
            "We may update these Terms & Conditions from time to time. Continued use of the site after changes constitutes acceptance of the revised terms.",
          ],
        },
      ]}
    />
  );
}
