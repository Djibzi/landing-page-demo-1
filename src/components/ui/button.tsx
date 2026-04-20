import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "dark";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-full border-2 cursor-pointer transition-all duration-200 font-body";

  const variantClasses: Record<string, string> = {
    primary:
      "bg-accent-500 text-white border-accent-500 hover:bg-accent-600 hover:border-accent-600 hover:shadow-glow",
    secondary:
      "bg-transparent text-accent-500 border-accent-500 hover:bg-accent-500 hover:text-white",
    ghost:
      "bg-transparent text-primary-600 border-primary-200 hover:border-primary-400 hover:text-primary-800",
    dark: "bg-primary-900 text-white border-primary-900 hover:bg-primary-700 hover:border-primary-700",
  };

  const sizeClasses: Record<string, string> = {
    sm: "text-[13px] px-5 py-2",
    md: "text-[15px] px-7 py-3",
    lg: "text-[17px] px-9 py-4",
  };

  return (
    <button
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}