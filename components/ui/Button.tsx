import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  href,
  target,
  rel,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 font-semibold rounded-lg transition-all duration-300 cursor-pointer select-none";

  const variants = {
    primary:
      "bg-accent-blue text-white hover:bg-accent-glow hover:shadow-lg hover:shadow-accent-blue/30 active:scale-95",
    outline:
      "border border-accent-blue/50 text-accent-blue hover:border-accent-blue hover:bg-accent-blue/10 hover:shadow-lg hover:shadow-accent-blue/20 active:scale-95",
    ghost:
      "text-text-secondary hover:text-text-primary hover:bg-white/5 active:scale-95",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
