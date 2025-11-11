import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

export type InputVariant = "flat" | "faded" | "bordered" | "underlined";
export type InputColor =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger";
export type InputSize = "sm" | "md" | "lg";
export type InputRadius = "none" | "sm" | "md" | "lg" | "full";

interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  variant?: InputVariant;
  color?: InputColor;
  size?: InputSize;
  radius?: InputRadius;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  errorMessage?: string;
}

const inputVariants = cva(
  "relative flex items-center w-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        flat: "bg-muted/80 border-transparent hover:bg-muted focus-within:ring-2 focus-within:ring-offset-0",
        faded:
          "bg-muted/40 border border-muted-foreground/30 hover:bg-muted/50 focus-within:ring-2 focus-within:ring-offset-0",
        bordered:
          "border border-input bg-transparent focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30",
        underlined:
          "border-0 border-b border-input rounded-none focus-within:border-ring focus-within:ring-0",
      },
      color: {
        default: "focus-within:ring-ring",
        primary: "focus-within:ring-primary focus-within:border-primary",
        secondary: "focus-within:ring-secondary focus-within:border-secondary",
        success: "focus-within:ring-success focus-within:border-success",
        warning: "focus-within:ring-warning focus-within:border-warning",
        danger: "focus-within:ring-destructive focus-within:border-destructive",
      },
      size: {
        sm: "h-8 text-sm px-2",
        md: "h-10 text-base px-3",
        lg: "h-12 text-lg px-4",
      },
      radius: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
      },
      error: {
        true: "border-destructive focus-within:ring-destructive/50",
        false: "",
      },
    },
    defaultVariants: {
      variant: "bordered",
      color: "default",
      size: "md",
      radius: "md",
      error: false,
    },
  }
);

function Input({
  className,
  type,
  variant,
  color,
  size,
  radius,
  startContent,
  endContent,
  errorMessage,
  ...props
}: InputProps) {
  const hasError = Boolean(errorMessage);

  return (
    <div className="w-full">
      <div
        className={cn(
          inputVariants({
            variant,
            color,
            size,
            radius,
            error: hasError,
            className,
          })
        )}
      >
        {startContent && (
          <span className="mr-2 flex items-center text-muted-foreground">
            {startContent}
          </span>
        )}

        <input
          type={type}
          data-slot="input"
          className={cn(
            "flex-1 bg-transparent outline-none border-0 text-foreground placeholder:text-muted-foreground",
            "file:text-foreground selection:bg-primary selection:text-primary-foreground",
            "disabled:pointer-events-none disabled:opacity-50",
            variant === "underlined" ? "px-0" : "px-1"
          )}
          aria-invalid={hasError}
          {...props}
        />

        {endContent && (
          <span className="ml-2 flex items-center text-muted-foreground">
            {endContent}
          </span>
        )}
      </div>

      {errorMessage && (
        <p className="mt-1 text-sm text-destructive">{errorMessage}</p>
      )}
    </div>
  );
}

export { Input, inputVariants };
