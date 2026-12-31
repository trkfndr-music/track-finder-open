import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_hsl(280_100%_65%_/_0.4)]",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-border bg-transparent backdrop-blur-sm hover:bg-secondary/50 hover:text-secondary-foreground hover:border-primary/50",
        secondary: "bg-secondary/80 backdrop-blur-sm text-secondary-foreground hover:bg-secondary/60",
        ghost: "hover:bg-secondary/50 hover:text-secondary-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        hero: "bg-gradient-to-r from-primary via-accent to-neon-blue text-primary-foreground font-semibold shadow-lg hover:shadow-[0_0_30px_hsl(280_100%_65%_/_0.5)] hover:scale-105 active:scale-100 glow-button",
        intent: "bg-secondary/30 backdrop-blur-sm border border-border/50 hover:border-primary/50 hover:bg-secondary/50 text-foreground font-medium",
        discovery: "bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 hover:bg-card/80 text-foreground font-medium hover:shadow-[0_0_15px_hsl(280_100%_65%_/_0.3)]",
        save: "bg-primary/20 backdrop-blur-sm border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground font-medium hover:shadow-[0_0_20px_hsl(280_100%_65%_/_0.4)]",
        saved: "bg-primary text-primary-foreground font-medium cursor-default shadow-[0_0_15px_hsl(280_100%_65%_/_0.4)]",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
