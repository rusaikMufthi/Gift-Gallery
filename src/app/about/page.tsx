import Link from "next/link";
import { Gift, Heart, ShieldCheck, Sparkles, Target, Users } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about Gift Gallery — our mission to make thoughtful gift-giving effortless for everyone.",
  path: "/about",
});

const values = [
  {
    icon: Heart,
    title: "Thoughtful first",
    text: "We obsess over relevance so every recommendation feels personal and considered.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & transparency",
    text: "We only recommend trusted retailers and are always upfront about our affiliate model.",
  },
  {
    icon: Sparkles,
    title: "Delightful by design",
    text: "A premium, fast and accessible experience on every device, every time.",
  },
];

const stats = [
  { value: "50k+", label: "Happy gift-givers" },
  { value: "1,000s", label: "Curated gifts" },
  { value: "8+", label: "Trusted merchants" },
  { value: "13", label: "Occasions covered" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Making gift-giving effortless"
        description="Gift Gallery helps thoughtful people find the perfect present — for any recipient, occasion, interest and budget."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Target className="h-4 w-4" /> Our mission
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight">
              Great gifts, without the guesswork
            </h2>
            <div className="mt-4 space-y-4 text-muted-foreground">
              <p>
                Finding the right gift can be surprisingly stressful. Endless
                tabs, conflicting reviews, and that nagging worry you&apos;ve
                picked the wrong thing. We built Gift Gallery to change that.
              </p>
              <p>
                We curate gift ideas from retailers we trust and organise them
                by the things that actually matter — who it&apos;s for, what
                they love, the occasion and your budget. When you find the one,
                we hand you over to the merchant to buy securely.
              </p>
              <p>
                We never sell products directly or process payments. Instead, we
                earn a small commission when you buy through our links, which
                keeps Gift Gallery free for everyone.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="gradient">
                <Link href="/gift-finder">
                  <Gift className="h-4 w-4" /> Try the Gift Finder
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">
                  <Users className="h-4 w-4" /> Work with us
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <Card
                key={s.label}
                className="flex flex-col items-center justify-center p-8 text-center"
              >
                <span className="gradient-text text-3xl font-bold sm:text-4xl">
                  {s.value}
                </span>
                <span className="mt-2 text-sm text-muted-foreground">
                  {s.label}
                </span>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section muted>
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">What we value</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            The principles that guide everything we build.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="p-6">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
