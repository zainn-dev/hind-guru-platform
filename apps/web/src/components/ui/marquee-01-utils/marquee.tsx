import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  className?: string;
  /** Scroll the other way. */
  reverse?: boolean;
  /** Stop while the pointer is over it. */
  pauseOnHover?: boolean;
  children: ReactNode;
  vertical?: boolean;
  /** How many copies of the children make the loop. */
  repeat?: number;
}

/**
 * Endless CSS marquee (pure CSS, works in server components). Speed comes from
 * `--duration`, spacing from `--gap`; set them with a class like `[--duration:30s]`.
 * Only the first copy is exposed to screen readers. With reduced motion it stops
 * and becomes a normal scrollable row.
 */
export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn(
        "group flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)]",
        vertical ? "flex-col motion-reduce:overflow-y-auto" : "flex-row motion-reduce:overflow-x-auto",
        className,
      )}
    >
      {Array.from({ length: repeat }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 || undefined}
          className={cn(
            "flex shrink-0 justify-around [gap:var(--gap)] motion-reduce:animate-none",
            vertical ? "animate-marquee-vertical flex-col" : "animate-marquee flex-row",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
            i > 0 && "motion-reduce:hidden",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
