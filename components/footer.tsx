import * as React from "react";
import Link from "next/link";
import { Apple, Newspaper, Play } from "lucide-react";

import { FOOTER_NAV, SITE_CONFIG } from "@/lib/constants";

function StoreButton({
  href,
  label,
  caption,
  Icon,
}: {
  href: string;
  label: string;
  caption: string;
  Icon: React.ComponentType<{ className?: string }>;
}): React.ReactElement {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 rounded-lg border bg-card px-4 py-2.5 text-card-foreground transition-colors hover:bg-accent"
    >
      <Icon className="h-6 w-6" />
      <span className="flex flex-col leading-tight">
        <span className="text-[0.65rem] uppercase tracking-wide text-muted-foreground">
          {caption}
        </span>
        <span className="text-sm font-semibold">{label}</span>
      </span>
    </Link>
  );
}

export function Footer(): React.ReactElement {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-background">
      <div className="container grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Newspaper className="h-4 w-4" />
            </span>
            <span className="text-lg tracking-tight">{SITE_CONFIG.name}</span>
          </Link>
          <p className="mt-3 max-w-md text-sm text-muted-foreground">
            {SITE_CONFIG.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <StoreButton
              href="https://apps.apple.com"
              caption="Download on the"
              label="App Store"
              Icon={Apple}
            />
            <StoreButton
              href="https://play.google.com"
              caption="Get it on"
              label="Google Play"
              Icon={Play}
            />
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Explore</h3>
          <ul className="mt-3 space-y-2">
            {FOOTER_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Stay in the loop</h3>
          <p className="mt-3 text-sm text-muted-foreground">
            Weekly dispatches on AI, markets, and design — straight to your inbox.
          </p>
          <Link
            href="/subscribe"
            className="mt-3 inline-flex text-sm font-medium text-primary hover:underline"
          >
            Subscribe to the newsletter →
          </Link>
        </div>
      </div>

      <div className="border-t">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted-foreground md:flex-row">
          <p>
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>Built with Next.js, Tailwind, and shadcn/ui.</p>
        </div>
      </div>
    </footer>
  );
}
