import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  title: string
  subtitle?: string
  className?: string
  light?: boolean
}

export function SectionHeading({ title, subtitle, className, light }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 text-center", className)}>
      <h2 className={cn(
        "font-serif text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl text-balance",
        light ? "text-card" : "text-foreground"
      )}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn(
          "mx-auto mt-4 max-w-2xl text-lg leading-relaxed",
          light ? "text-card/80" : "text-muted-foreground"
        )}>
          {subtitle}
        </p>
      )}
      <div className={cn(
        "mx-auto mt-6 h-[2px] w-16",
        light ? "bg-secondary" : "bg-primary"
      )} />
    </div>
  )
}
