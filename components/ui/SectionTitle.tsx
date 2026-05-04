import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle: string;
  className?: string;
  align?: "center" | "start";
}

export default function SectionTitle({
  title,
  subtitle,
  className,
  align = "center",
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "mb-16",
        align === "center" ? "text-center" : "text-start",
        className
      )}
    >
      <span className="inline-block text-accent-blue font-mono text-sm tracking-widest uppercase mb-3 opacity-80">
        // {title}
      </span>
      <h2 className="text-3xl lg:text-4xl font-display font-bold text-text-primary">
        {subtitle}
      </h2>
      <div
        className={cn(
          "mt-4 h-px bg-gradient-to-r from-transparent via-accent-blue/50 to-transparent",
          align === "center" ? "w-24 mx-auto" : "w-24"
        )}
      />
    </div>
  );
}
