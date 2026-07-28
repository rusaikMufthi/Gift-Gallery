import { PageHeader } from "@/components/shared/page-header";

export interface LegalSection {
  heading: string;
  body: string[];
}

interface LegalPageProps {
  title: string;
  slug: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}

/** Shared, accessible layout for all legal/policy pages. */
export function LegalPage({
  title,
  slug,
  intro,
  updated,
  sections,
}: LegalPageProps) {
  return (
    <>
      <PageHeader
        title={title}
        description={intro}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: title, href: `/${slug}` },
        ]}
      />
      <div className="container-wide py-12">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-muted-foreground">
            Last updated: {updated}
          </p>
          <div className="mt-8 space-y-8">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-bold tracking-tight">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
                  {section.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
