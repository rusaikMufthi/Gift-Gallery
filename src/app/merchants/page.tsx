import { getMerchants } from "@/services";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { MerchantCard } from "@/components/merchants/merchant-card";

export const metadata = buildMetadata({
  title: "Our Merchants",
  description:
    "Discover the trusted retailers and independent makers we partner with to bring you the best gift ideas.",
  path: "/merchants",
});

export default async function MerchantsPage() {
  const merchants = await getMerchants();

  return (
    <>
      <PageHeader
        title="Trusted Merchants"
        description="We partner with retailers and makers we trust, so you can shop with confidence."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Merchants", href: "/merchants" },
        ]}
      />
      <div className="container-wide py-12">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {merchants.map((m) => (
            <MerchantCard key={m.id} merchant={m} />
          ))}
        </div>
      </div>
    </>
  );
}
