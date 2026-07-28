import { getRecipients } from "@/services";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { CollectionCard } from "@/components/shared/collection-card";

export const metadata = buildMetadata({
  title: "Gifts by Recipient",
  description:
    "Find the perfect gift for anyone — mum, dad, partner, kids, friends, colleagues, grandparents and even pets.",
  path: "/recipients",
});

export default async function RecipientsPage() {
  const recipients = await getRecipients();

  return (
    <>
      <PageHeader
        title="Shop by Recipient"
        description="Tell us who it's for and we'll point you to gifts they'll genuinely love."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Recipients", href: "/recipients" },
        ]}
      />
      <div className="container-wide py-12">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {recipients.map((r) => (
            <CollectionCard
              key={r.id}
              href={`/recipients/${r.slug}`}
              name={r.name}
              description={r.description}
              image={r.image}
              icon={r.icon}
            />
          ))}
        </div>
      </div>
    </>
  );
}
