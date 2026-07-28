import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description: "How and why Gift Gallery uses cookies.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      slug="cookie-policy"
      updated="1 July 2026"
      intro="This Cookie Policy explains how Gift Gallery uses cookies and similar technologies."
      sections={[
        {
          heading: "What are cookies?",
          body: [
            "Cookies are small text files stored on your device when you visit a website. They help the site remember your preferences and understand how it is used.",
          ],
        },
        {
          heading: "How we use cookies",
          body: [
            "We use essential cookies to make our site work, preference cookies to remember settings such as your theme, and analytics cookies to measure and improve performance.",
            "We may also use affiliate tracking cookies so our partner merchants can attribute purchases made through our links.",
          ],
        },
        {
          heading: "Managing cookies",
          body: [
            "You can control and delete cookies through your browser settings. Please note that disabling some cookies may affect the functionality of the site.",
          ],
        },
      ]}
    />
  );
}
