import { Link } from "@tanstack/react-router";
import { useRef, type ComponentProps, type MouseEvent, type ReactNode } from "react";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary:
    "bg-gradient-to-r from-primary via-secondary to-accent text-primary-foreground shadow-[0_14px_40px_-14px_var(--glow-1)] hover:shadow-[0_20px_50px_-12px_var(--glow-1)] hover:-translate-y-0.5 animate-gradient-pan",
  ghost:
    "border border-border bg-card/50 text-foreground backdrop-blur hover:border-primary/50 hover:text-primary hover:-translate-y-0.5",
  soft: "bg-primary/10 text-primary hover:bg-primary/15",
};

function useRipple() {
  const ref = useRef<HTMLElement | null>(null);
  const spawn = (event: MouseEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const circle = document.createElement("span");
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    circle.style.cssText = `position:absolute;left:${event.clientX - rect.left - size / 2}px;top:${event.clientY - rect.top - size / 2}px;width:${size}px;height:${size}px;border-radius:9999px;background:currentColor;opacity:.35;pointer-events:none;animation:ripple-out .65s ease-out forwards;`;
    el.appendChild(circle);
    setTimeout(() => circle.remove(), 700);
  };
  return { ref, spawn };
}

type Variant = keyof typeof variants;

export function LuxeLink({
  variant = "primary",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; children: ReactNode }) {
  const { spawn } = useRipple();
  return (
    <Link
      {...props}
      onClick={(e) => {
        spawn(e as unknown as MouseEvent<HTMLElement>);
        props.onClick?.(e);
      }}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function LuxeAnchor({
  variant = "primary",
  className = "",
  children,
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  const { spawn } = useRipple();
  return (
    <a
      {...props}
      onClick={(e) => {
        spawn(e);
        props.onClick?.(e);
      }}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export function LuxeButton({
  variant = "primary",
  className = "",
  children,
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  const { spawn } = useRipple();
  return (
    <button
      {...props}
      onClick={(e) => {
        spawn(e);
        props.onClick?.(e);
      }}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
