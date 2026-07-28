import { Mail, Gift, Tag, Sparkles } from "lucide-react";
import { NewsletterForm } from "@/components/forms/newsletter-form";

const perks = [
  { icon: Gift, label: "Curated holiday gift ideas" },
  { icon: Tag, label: "Exclusive deals & special offers" },
  { icon: Sparkles, label: "Fresh inspiration every week" },
];

export function NewsletterSection() {
  return (
    <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/10 via-background to-accent/10 p-8 shadow-soft sm:p-12">
      <div className="hero-glow pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-2xl text-center">
        <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white shadow-soft">
          <Mail className="h-7 w-7" />
        </span>
        <h2 className="text-balance text-2xl font-bold sm:text-3xl">
          Never run out of gift ideas
        </h2>
        <p className="mt-3 text-muted-foreground">
          Join our newsletter for handpicked gift inspiration, seasonal guides
          and the best deals — delivered straight to your inbox.
        </p>

        <div className="mx-auto mt-6 max-w-md">
          <NewsletterForm source="homepage" />
          <p className="mt-3 text-xs text-muted-foreground">
            No spam. Unsubscribe anytime.
          </p>
        </div>

        <ul className="mt-8 flex flex-col items-center justify-center gap-3 text-sm sm:flex-row sm:gap-6">
          {perks.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-primary" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
