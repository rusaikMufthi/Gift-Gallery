"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  defaultValue?: string;
  placeholder?: string;
  size?: "default" | "lg";
  className?: string;
}

/** Controlled search form that navigates to the search results page. */
export function SearchBar({
  defaultValue = "",
  placeholder = "Search gifts, brands, occasions…",
  size = "default",
  className,
}: SearchBarProps) {
  const router = useRouter();
  const [value, setValue] = React.useState(defaultValue);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = value.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      className={cn(
        "flex w-full items-center gap-2 rounded-full border bg-background/80 p-1.5 shadow-soft backdrop-blur",
        size === "lg" ? "pl-5" : "pl-4",
        className,
      )}
    >
      <Search
        className={cn(
          "shrink-0 text-muted-foreground",
          size === "lg" ? "h-5 w-5" : "h-4 w-4",
        )}
      />
      <label htmlFor="site-search" className="sr-only">
        Search
      </label>
      <input
        id="site-search"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full bg-transparent outline-none placeholder:text-muted-foreground",
          size === "lg" ? "text-base" : "text-sm",
        )}
      />
      <Button
        type="submit"
        variant="gradient"
        size={size === "lg" ? "default" : "sm"}
        className="shrink-0"
      >
        Search
      </Button>
    </form>
  );
}
