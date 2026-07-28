"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { newsletterSchema, type NewsletterInput } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface NewsletterFormProps {
  source?: string;
  className?: string;
  variant?: "default" | "inline";
}

export function NewsletterForm({
  source = "footer",
  className,
  variant = "default",
}: NewsletterFormProps) {
  const [status, setStatus] = React.useState<"idle" | "success" | "error">(
    "idle",
  );
  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { source },
  });

  const onSubmit = async (values: NewsletterInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Something went wrong.");
      }
      setStatus("success");
      reset({ email: "", source });
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error ? err.message : "Something went wrong.",
      );
    }
  };

  if (status === "success") {
    return (
      <div
        className={cn(
          "flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600 dark:text-emerald-400",
          className,
        )}
        role="status"
      >
        <CheckCircle2 className="h-5 w-5" />
        You&apos;re subscribed! Check your inbox for gift inspiration.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn("w-full", className)}
      noValidate
    >
      <div
        className={cn(
          "flex gap-2",
          variant === "default" ? "flex-col sm:flex-row" : "flex-row",
        )}
      >
        <div className="flex-1">
          <label htmlFor={`newsletter-${source}`} className="sr-only">
            Email address
          </label>
          <Input
            id={`newsletter-${source}`}
            type="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </div>
        <Button type="submit" variant="gradient" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          Subscribe
        </Button>
      </div>
      {errors.email && (
        <p className="mt-2 text-sm text-destructive">{errors.email.message}</p>
      )}
      {serverError && (
        <p className="mt-2 text-sm text-destructive">{serverError}</p>
      )}
    </form>
  );
}
