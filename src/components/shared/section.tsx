import { cn } from "@/lib/utils";

/** Consistent vertical rhythm + container for page sections. */
export function Section({
  children,
  className,
  containerClassName,
  muted = false,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  muted?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-14 sm:py-20",
        muted && "bg-secondary/40",
        className,
      )}
    >
      <div className={cn("container-wide", containerClassName)}>{children}</div>
    </section>
  );
}
