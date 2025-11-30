import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-surface text-foreground",
        secondary:
          "border-transparent bg-surface-alt text-foreground",
        success:
          "border-transparent bg-success text-primary-foreground",
        warning:
          "border-transparent bg-warning text-primary-foreground",
        error:
          "border-transparent bg-error text-primary-foreground",
        outline:
          "text-foreground border-border",
        accent:
          "border-transparent bg-accent text-primary-foreground",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        default: "px-2.5 py-0.5 text-xs",
        lg: "px-3 py-1 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean
  pulse?: boolean
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, dot, pulse, ...props }, ref) => {
    const dotColors = {
      default: "bg-foreground",
      secondary: "bg-foreground",
      success: "bg-success",
      warning: "bg-warning",
      error: "bg-error",
      outline: "bg-foreground",
      accent: "bg-accent",
    }

    return (
      <motion.div
        ref={ref}
        className={cn(badgeVariants({ variant, size }), className)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.1 }}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              "mr-1.5 h-2 w-2 rounded-full",
              dotColors[variant as keyof typeof dotColors] || dotColors.default
            )}
          >
            {pulse && (
              <motion.span
                className="block h-full w-full rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ backgroundColor: 'currentColor' }}
              />
            )}
          </span>
        )}
        {props.children}
      </motion.div>
    )
  }
)
Badge.displayName = "Badge"

export { Badge, badgeVariants }