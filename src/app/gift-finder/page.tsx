import { getRecipients, getOccasions, getInterests } from "@/services";
import { budgetRanges } from "@/constants/site";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { GiftFinderFlow } from "@/components/gift-finder/gift-finder-flow";

export const metadata = buildMetadata({
  title: "Gift Finder",
  description:
    "Answer a few quick questions and our free Gift Finder will recommend the perfect gifts tailored to the recipient, occasion, budget and interests.",
  path: "/gift-finder",
});

export default async function GiftFinderPage() {
  const [recipients, occasions, interests] = await Promise.all([
    getRecipients(),
    getOccasions(),
    getInterests(),
  ]);

  return (
    <>
      <PageHeader
        title="Gift Finder"
        description="Not sure what to get? Answer four quick questions and we'll suggest thoughtful gifts, tailored just for them."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Gift Finder", href: "/gift-finder" },
        ]}
      />
      <div className="container-wide py-14">
        <GiftFinderFlow
          recipients={recipients}
          occasions={occasions}
          budgets={budgetRanges}
          interests={interests}
        />
      </div>
    </>
  );
}
