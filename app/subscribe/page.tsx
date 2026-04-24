import type { Metadata } from "next";
import { Check } from "lucide-react";

import { NewsletterForm } from "@/components/newsletter-form";

export const metadata: Metadata = {
  title: "Subscribe",
  description:
    "Subscribe to Oracle — one short dispatch each week on AI, markets, and design.",
};

const benefits = [
  "One curated essay each week",
  "Access to the complete archive",
  "Subscriber-only deep dives and interviews",
  "No ads, no tracking, easy unsubscribe",
];

export default function SubscribePage(): React.ReactElement {
  return (
    <section className="container flex flex-col items-center py-16 md:py-24">
      <div className="max-w-xl text-center">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Subscribe to Oracle
        </h1>
        <p className="mt-3 text-muted-foreground">
          Join {new Intl.NumberFormat("en-US").format(1284)} readers who rely on
          Oracle for sharp, honest writing on what matters.
        </p>
      </div>

      <div className="mt-10 w-full max-w-md">
        <NewsletterForm showName />
      </div>

      <ul className="mt-10 grid w-full max-w-2xl gap-3 text-sm sm:grid-cols-2">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
