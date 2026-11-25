"use client";
import type { ReactNode } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

/** Primary CTA that goes to /scan when signed in, otherwise through signup and back to /scan. */
export function ScanCTA({
  children = "Start Free Scan",
  variant = "accent",
  size = "lg",
  className,
  showAccountNote = false,
}: {
  children?: ReactNode;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  showAccountNote?: boolean;
}) {
  const { user } = useAuth();
  const button = (
    <Button href={user ? "/scan" : "/signup?redirect=%2Fscan"} variant={variant} size={size} className={className}>
      {children}
    </Button>
  );
  if (user || !showAccountNote) return button;
  return (
    <div>
      {button}
      <p className="mt-2 text-sm">A free account is required to scan.</p>
    </div>
  );
}
