import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Gift Gallery collects, uses and protects your data.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      slug="privacy-policy"
      updated="1 July 2026"
      intro="This Privacy Policy explains how Gift Gallery handles your personal information."
      sections={[
        {
          heading: "Information we collect",
          body: [
            "We collect information you provide directly, such as your email address when you subscribe to our newsletter or the details you share when contacting us.",
            "We also collect certain information automatically, including anonymised usage data and cookies, to understand how our site is used and improve it.",
          ],
        },
        {
          heading: "How we use your information",
          body: [
            "We use your information to operate and improve Gift Gallery, send you the communications you have requested, respond to your enquiries, and measure the performance of our content and affiliate links.",
          ],
        },
        {
          heading: "Sharing your information",
          body: [
            "We do not sell your personal information. We may share limited data with trusted service providers (such as analytics and email providers) who process it on our behalf under appropriate safeguards.",
          ],
        },
        {
          heading: "Your rights",
          body: [
            "Depending on your location, you may have the right to access, correct or delete your personal data, and to object to or restrict certain processing. To exercise these rights, please contact us.",
          ],
        },
        {
          heading: "Contact",
          body: [
            "If you have questions about this policy, please get in touch via our Contact page.",
          ],
        },
      ]}
    />
  );
}
