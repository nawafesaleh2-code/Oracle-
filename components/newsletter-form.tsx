"use client";

import * as React from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

interface NewsletterFormProps {
  className?: string;
  showName?: boolean;
  variant?: "stacked" | "inline";
}

export function NewsletterForm({
  className,
  showName = false,
  variant = "stacked",
}: NewsletterFormProps): React.ReactElement {
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const [status, setStatus] = React.useState<Status>("idle");
  const [message, setMessage] = React.useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setStatus("submitting");
    setMessage(null);

    const result = await api.subscribe({ email, name: showName ? name : undefined });

    if (result.error) {
      setStatus("error");
      setMessage(result.error);
      return;
    }

    setStatus("success");
    setMessage("You're in. Check your inbox for a welcome note.");
    setEmail("");
    setName("");
  }

  if (status === "success") {
    return (
      <div
        className={cn(
          "flex items-start gap-3 rounded-lg border bg-card p-4 text-sm",
          className,
        )}
        role="status"
      >
        <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary" />
        <div>
          <p className="font-medium">Subscribed</p>
          <p className="text-muted-foreground">{message}</p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        variant === "inline"
          ? "flex w-full flex-col gap-2 sm:flex-row"
          : "flex w-full flex-col gap-3",
        className,
      )}
      noValidate
    >
      {showName ? (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="newsletter-name">Name</Label>
          <Input
            id="newsletter-name"
            type="text"
            placeholder="Ada Lovelace"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
      ) : null}

      <div className={cn("flex flex-col gap-1.5", variant === "inline" && "flex-1")}>
        {variant === "stacked" ? (
          <Label htmlFor="newsletter-email">Email</Label>
        ) : null}
        <Input
          id="newsletter-email"
          type="email"
          required
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={status === "error"}
        />
      </div>

      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Subscribing
          </>
        ) : (
          "Subscribe"
        )}
      </Button>

      {status === "error" && message ? (
        <p className="text-sm text-destructive" role="alert">
          {message}
        </p>
      ) : null}
    </form>
  );
}
