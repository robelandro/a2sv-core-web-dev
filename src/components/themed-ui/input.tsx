import * as React from "react";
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
}

const sizeClasses: Record<InputSize, string> = {
  sm: "h-8 text-sm px-2",
  md: "h-10 text-base px-3",
  lg: "h-12 text-lg px-4",
};

const radiusClasses: Record<InputRadius, string> = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

const variantClasses: Record<InputVariant, string> = {
  flat: "bg-muted/30 border-transparent hover:bg-muted/40 focus-within:ring-2 focus-within:ring-offset-0",
  faded:
    "bg-muted/20 border border-muted-foreground/20 hover:bg-muted/30 focus-within:ring-2 focus-within:ring-offset-0",
  bordered:
    "border border-input bg-transparent focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30",
  underlined:
    "border-0 border-b border-input rounded-none focus-within:border-ring focus-within:ring-0",
};

const colorClasses: Record<InputColor, string> = {
  default: "focus-within:ring-ring",
  primary: "focus-within:ring-primary focus-within:border-primary",
  secondary: "focus-within:ring-secondary focus-within:border-secondary",
  success: "focus-within:ring-success focus-within:border-success",
  warning: "focus-within:ring-warning focus-within:border-warning",
  danger: "focus-within:ring-destructive focus-within:border-destructive",
};

function Input({
  className,
  type,
  variant = "bordered",
  color = "default",
  size = "md",
  radius = "md",
  startContent,
  endContent,
  ...props
}: InputProps) {
  return (
    <div
      className={cn(
        "relative flex items-center w-full transition-all duration-200",
        variantClasses[variant],
        colorClasses[color],
        sizeClasses[size],
        radiusClasses[radius],
        "disabled:opacity-50 disabled:cursor-not-allowed"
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
          variant === "underlined" ? "px-0" : "px-1",
          className
        )}
        {...props}
      />

      {endContent && (
        <span className="ml-2 flex items-center text-muted-foreground">
          {endContent}
        </span>
      )}

      {variant === "underlined" && (
        <span
          className={cn(
            "absolute bottom-0 left-0 w-0 h-[2px] bg-current transition-all duration-300 ease-out",
            "focus-within:w-full",
            color === "primary" && "bg-primary",
            color === "secondary" && "bg-secondary",
            color === "success" && "bg-success",
            color === "warning" && "bg-warning",
            color === "danger" && "bg-destructive"
          )}
        />
      )}
    </div>
  );
}

export { Input };
