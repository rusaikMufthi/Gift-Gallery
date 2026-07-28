"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Loader2, RotateCcw, Sparkles } from "lucide-react";
import type { BudgetRange, Interest, Occasion, Product, Recipient } from "@/types";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/shared/icon";
import { ProductGrid } from "@/components/products/product-grid";
import { cn } from "@/lib/utils";

interface Answers {
  recipient?: string;
  occasion?: string;
  budget?: BudgetRange["id"];
  interests: string[];
}

interface GiftFinderFlowProps {
  recipients: Recipient[];
  occasions: Occasion[];
  budgets: BudgetRange[];
  interests: Interest[];
}

const steps = ["Recipient", "Occasion", "Budget", "Interests"] as const;

export function GiftFinderFlow({
  recipients,
  occasions,
  budgets,
  interests,
}: GiftFinderFlowProps) {
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<Answers>({ interests: [] });
  const [results, setResults] = React.useState<Product[] | null>(null);
  const [loading, setLoading] = React.useState(false);

  const total = steps.length;
  const progress = results ? 100 : (step / total) * 100;

  const next = () => setStep((s) => Math.min(s + 1, total - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const restart = () => {
    setAnswers({ interests: [] });
    setResults(null);
    setStep(0);
  };

  const submit = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/gift-finder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      const data = (await res.json()) as { products: Product[] };
      setResults(data.products ?? []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleInterest = (slug: string) =>
    setAnswers((a) => ({
      ...a,
      interests: a.interests.includes(slug)
        ? a.interests.filter((i) => i !== slug)
        : [...a.interests, slug],
    }));

  if (results) {
    return (
      <div>
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" /> Your personalised gift ideas
          </span>
          <h2 className="text-2xl font-bold sm:text-3xl">
            We found {results.length} great {results.length === 1 ? "gift" : "gifts"}
          </h2>
          <Button variant="outline" onClick={restart}>
            <RotateCcw className="h-4 w-4" /> Start over
          </Button>
        </div>
        <div className="mt-10">
          <ProductGrid products={results} priorityCount={4} />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Progress */}
      <div className="mb-8">
        <div className="mb-2 flex justify-between text-sm text-muted-foreground">
          <span className="font-medium text-foreground">
            Step {step + 1} of {total}: {steps[step]}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
            animate={{ width: `${((step + 1) / total) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
        >
          {step === 0 && (
            <StepGrid title="Who are you buying for?">
              {recipients.map((r) => (
                <OptionCard
                  key={r.id}
                  icon={r.icon}
                  label={r.name}
                  selected={answers.recipient === r.slug}
                  onClick={() =>
                    setAnswers((a) => ({ ...a, recipient: r.slug }))
                  }
                />
              ))}
            </StepGrid>
          )}

          {step === 1 && (
            <StepGrid title="What's the occasion?">
              {occasions.map((o) => (
                <OptionCard
                  key={o.id}
                  icon={o.icon}
                  label={o.name}
                  selected={answers.occasion === o.slug}
                  onClick={() =>
                    setAnswers((a) => ({ ...a, occasion: o.slug }))
                  }
                />
              ))}
            </StepGrid>
          )}

          {step === 2 && (
            <StepGrid title="What's your budget?" columns={2}>
              {budgets.map((b) => (
                <OptionCard
                  key={b.id}
                  label={b.label}
                  selected={answers.budget === b.id}
                  onClick={() => setAnswers((a) => ({ ...a, budget: b.id }))}
                />
              ))}
            </StepGrid>
          )}

          {step === 3 && (
            <StepGrid title="Any particular interests? (pick a few)">
              {interests.map((i) => (
                <OptionCard
                  key={i.id}
                  icon={i.icon}
                  label={i.name}
                  selected={answers.interests.includes(i.slug)}
                  onClick={() => toggleInterest(i.slug)}
                />
              ))}
            </StepGrid>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="mt-10 flex items-center justify-between">
        <Button variant="ghost" onClick={back} disabled={step === 0}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        {step < total - 1 ? (
          <Button variant="gradient" onClick={next}>
            Next <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button variant="gradient" onClick={submit} disabled={loading}>
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Show my gifts <Sparkles className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

function StepGrid({
  title,
  children,
  columns = 3,
}: {
  title: string;
  children: React.ReactNode;
  columns?: 2 | 3;
}) {
  return (
    <div>
      <h2 className="text-center text-xl font-bold sm:text-2xl">{title}</h2>
      <div
        className={cn(
          "mt-8 grid gap-3",
          columns === 2
            ? "grid-cols-1 sm:grid-cols-2"
            : "grid-cols-2 sm:grid-cols-3",
        )}
      >
        {children}
      </div>
    </div>
  );
}

function OptionCard({
  icon,
  label,
  selected,
  onClick,
}: {
  icon?: string;
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-2xl border-2 bg-card p-5 text-center text-sm font-medium transition-all hover:-translate-y-0.5 hover:shadow-soft",
        selected
          ? "border-primary bg-primary/5 shadow-soft"
          : "border-border",
      )}
    >
      {icon && (
        <span
          className={cn(
            "grid h-11 w-11 place-items-center rounded-xl",
            selected
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-muted-foreground",
          )}
        >
          <Icon name={icon} className="h-5 w-5" />
        </span>
      )}
      {label}
    </button>
  );
}
