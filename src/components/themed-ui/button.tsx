"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "solid"
  | "faded"
  | "bordered"
  | "flat"
  | "ghost"
  | "light";

export type ButtonColor =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

export type ButtonRadius = "none" | "sm" | "md" | "lg" | "full";

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "color">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  isLoading?: boolean;
}

const buttonVariants = cva(
  "relative inline-flex items-center justify-center whitespace-nowrap font-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 select-none overflow-hidden",
  {
    variants: {
      variant: {
        solid: "shadow-sm",
        faded: "bg-muted/20 hover:bg-muted/30 text-foreground dark:bg-input/40",
        bordered:
          "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground dark:border-input",
        flat: "bg-muted hover:bg-muted/70 text-foreground dark:bg-input/30",
        ghost:
          "bg-transparent hover:bg-accent/40 text-foreground dark:hover:bg-accent/20",
        light: "bg-transparent text-foreground hover:bg-muted/20",
      },
      color: {
        default: "bg-background text-foreground hover:bg-accent",
        primary:
          "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-primary/40",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-secondary/40",
        success:
          "bg-success text-success-foreground hover:bg-success/90 focus-visible:ring-success/40",
        warning:
          "bg-warning text-warning-foreground hover:bg-warning/90 focus-visible:ring-warning/40",
        danger:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/40",
      },
      size: {
        sm: "h-8 text-sm px-3 has-[>svg]:px-2 gap-1.5",
        md: "h-10 text-base px-4 has-[>svg]:px-3 gap-2",
        lg: "h-12 text-lg px-6 has-[>svg]:px-4 gap-3",
      },
      radius: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
      },
    },
    compoundVariants: [
      {
        variant: "bordered",
        color: "primary",
        class: "border-primary text-primary hover:bg-primary/10",
      },
      {
        variant: "bordered",
        color: "danger",
        class: "border-destructive text-destructive hover:bg-destructive/10",
      },
      {
        variant: "faded",
        color: "primary",
        class:
          "bg-primary/10 text-primary hover:bg-primary/20 focus-visible:ring-primary/30",
      },
    ],
    defaultVariants: {
      variant: "solid",
      color: "primary",
      size: "md",
      radius: "md",
    },
  }
);

export function Button({
  className,
  variant,
  color,
  size,
  radius,
  asChild = false,
  startContent,
  endContent,
  isLoading = false,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(
        buttonVariants({ variant, color, size, radius }),
        className,
        "focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.97] hover:cursor-pointer"
      )}
      {...props}
    >
      {isLoading ? (
        <span className="absolute inset-0 flex items-center justify-center">
          <svg
            className="animate-spin h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
        </span>
      ) : (
        <>
          {startContent && (
            <span className="flex items-center justify-center shrink-0">
              {startContent}
            </span>
          )}
          <span>{children}</span>
          {endContent && (
            <span className="flex items-center justify-center shrink-0">
              {endContent}
            </span>
          )}
        </>
      )}
    </Comp>
  );
}

Button.displayName = "Button";
