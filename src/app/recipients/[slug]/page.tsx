import { notFound } from "next/navigation";
import {
  getRecipients,
  getRecipientBySlug,
  queryProducts,
} from "@/services";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { ProductCollection } from "@/components/products/product-collection";
import { AdSlot } from "@/components/shared/ad-slot";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const recipients = await getRecipients();
  return recipients.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const recipient = await getRecipientBySlug(slug);
  if (!recipient) return buildMetadata({ title: "Recipient not found" });
  return buildMetadata({
    title: `Gifts for ${recipient.name}`,
    description: recipient.description,
    path: `/recipients/${recipient.slug}`,
    image: recipient.image,
  });
}

export default async function RecipientPage({ params }: Props) {
  const { slug } = await params;
  const recipient = await getRecipientBySlug(slug);
  if (!recipient) notFound();

  const { items } = await queryProducts({
    recipient: recipient.slug,
    perPage: 1000,
  });

  return (
    <>
      <PageHeader
        title={`Gifts for ${recipient.name}`}
        description={recipient.description}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Recipients", href: "/recipients" },
          { name: recipient.name, href: `/recipients/${recipient.slug}` },
        ]}
      />
      <div className="container-wide py-12">
        <AdSlot format="leaderboard" className="mb-10" />
        <ProductCollection products={items} />
      </div>
    </>
  );
}
