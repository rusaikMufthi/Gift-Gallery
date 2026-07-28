import Link from "next/link";
import { Facebook, Gift, Instagram, Twitter } from "lucide-react";
import { footerNav, siteConfig } from "@/constants/site";
import { NewsletterForm } from "@/components/forms/newsletter-form";

const socialLinks = [
  { label: "Twitter", href: siteConfig.links.twitter, Icon: Twitter },
  { label: "Facebook", href: siteConfig.links.facebook, Icon: Facebook },
  { label: "Instagram", href: siteConfig.links.instagram, Icon: Instagram },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t bg-secondary/40">
      <div className="container-wide py-14">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
                <Gift className="h-5 w-5" />
              </span>
              <span className="text-lg">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="mt-6 max-w-sm">
              <p className="mb-2 text-sm font-semibold">
                Get gift inspiration in your inbox
              </p>
              <NewsletterForm source="footer" />
            </div>
          </div>

          <FooterColumn title="Explore" links={footerNav.explore} />
          <FooterColumn title="Company" links={footerNav.company} />
          <FooterColumn title="Legal" links={footerNav.legal} />
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full border bg-background text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Gift Gallery is a participant in various affiliate programmes. We may
          earn a commission from qualifying purchases at no extra cost to you.
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { title: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
