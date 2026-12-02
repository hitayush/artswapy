import * as React from "react"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

function Select({
  className,
  wrapperClassName,
  children,
  ...props
}: React.ComponentProps<"select"> & { wrapperClassName?: string }) {
  return (
    <div className={cn("relative w-full", wrapperClassName)} data-slot="select-wrapper">
      <select
        data-slot="select"
        className={cn(
          "h-11 w-full appearance-none border border-input bg-bg pr-9 pl-3 text-base transition-colors outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive md:text-sm",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDownIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 opacity-65"
      />
    </div>
  )
}

export { Select }
