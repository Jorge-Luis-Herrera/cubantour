import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
        brand:
          "bg-[linear-gradient(135deg,var(--emerald-600)_0%,var(--emerald-800)_100%)] text-white shadow-[0_8px_20px_rgba(5,150,105,0.28)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(5,150,105,0.38)] active:translate-y-0 [&_svg]:transition-transform [&_svg]:duration-250 [&_svg]:ease-[var(--brand-ease)] hover:[&_svg]:translate-x-[3px]",
        coral:
          "bg-[linear-gradient(135deg,var(--coral-500)_0%,var(--coral-600)_100%)] text-white shadow-[0_8px_20px_rgba(234,88,12,0.30)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(234,88,12,0.40)] active:translate-y-0 [&_svg]:transition-transform [&_svg]:duration-250 [&_svg]:ease-[var(--brand-ease)] hover:[&_svg]:translate-x-[3px]",
        navy: "bg-[linear-gradient(135deg,var(--navy-900)_0%,var(--navy-800)_100%)] text-white shadow-[0_8px_20px_rgba(15,23,42,0.25)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(15,23,42,0.35)] active:translate-y-0 [&_svg]:transition-transform [&_svg]:duration-250 [&_svg]:ease-[var(--brand-ease)] hover:[&_svg]:translate-x-[3px]",
        "brand-ghost":
          "border-white/35 bg-white/8 text-white shadow-none backdrop-blur-[8px] hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/16 hover:shadow-none active:translate-y-0",
        "brand-outline":
          "border-brand-700 bg-transparent text-brand-800 shadow-none hover:-translate-y-0.5 hover:bg-brand-600/8 hover:shadow-none active:translate-y-0",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
        cta: "h-auto gap-2.5 rounded-[var(--brand-radius-md)] px-[30px] py-[15px] text-[15px] font-semibold tracking-[0.01em] whitespace-nowrap",
        "cta-sm":
          "h-auto gap-2 rounded-[var(--brand-radius-md)] px-4 py-[11px] text-sm font-semibold tracking-[0.01em] whitespace-nowrap",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
