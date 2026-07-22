import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-forest text-white",
        amber: "border-transparent bg-amber text-white",
        outline: "border-forest text-forest",
        cream: "border-transparent bg-cream text-charcoal",
        emerald: "border-transparent bg-emerald text-white",
        coral: "border-transparent bg-coral text-white",
        sand: "border-transparent bg-sand text-charcoal",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
