import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound(): React.ReactElement {
  return (
    <section className="container flex flex-col items-center py-24 text-center">
      <h1 className="text-5xl font-bold tracking-tight">404</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        We couldn&apos;t find the page you&apos;re looking for. It may have been
        moved or never existed.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Back home</Link>
      </Button>
    </section>
  );
}
