import { cn } from "@/utils/cn";
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded px-4 py-2 text-sm font-medium transition-colors",
        variant === "primary" && "bg-black text-white hover:bg-black/80",
        variant === "secondary" && "bg-gray-100 text-black hover:bg-gray-200",
        className,
      )}
      {...props}
    />
  );
}
