import type { SVGProps } from "react";

import { cn } from "@/lib/utils";

export type IconName =
  | "pin"
  | "clock"
  | "leaf"
  | "eye"
  | "users"
  | "sprout"
  | "arrow-right"
  | "arrow-up"
  | "chevron-down"
  | "chevron-right"
  | "check"
  | "x"
  | "phone"
  | "mail"
  | "globe"
  | "user"
  | "badge"
  | "sun"
  | "tree"
  | "chip"
  | "target"
  | "alert"
  | "layers"
  | "arrow-loop"
  | "whatsapp"
  | "facebook"
  | "instagram";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  /** Solid-fill icons (WhatsApp, Facebook); default is stroked outline style. */
  filled?: boolean;
}

export function Icon({ name, filled = false, className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn(
        "inline-block size-[1em] shrink-0 align-[-0.125em] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]",
        filled && "fill-current stroke-none",
        className,
      )}
      {...props}
    >
      <use href={`#i-${name}`} />
    </svg>
  );
}
