import { Mail, MessageSquare, Clock } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with the Gift Gallery team. We'd love to hear your questions, feedback and partnership enquiries.",
  path: "/contact",
});

const details = [
  { icon: Mail, title: "Email us", value: siteConfig.contactEmail },
  { icon: MessageSquare, title: "Partnerships", value: "partners@giftgallery.example" },
  { icon: Clock, title: "Response time", value: "Within 1–2 business days" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Get in touch"
        description="Questions, feedback or a partnership idea? We'd love to hear from you."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />
      <div className="container-wide py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="space-y-4">
            {details.map(({ icon: Icon, title, value }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-2xl border bg-card p-5 shadow-soft"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-muted-foreground">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border bg-card p-6 shadow-soft sm:p-8">
            <h2 className="text-xl font-bold">Send us a message</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Fill in the form and we&apos;ll be in touch shortly.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
