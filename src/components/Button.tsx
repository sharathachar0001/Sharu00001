import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "bronze-outline";

const styles: Record<Variant, string> = {
  primary: "bg-bronze text-ivory hover:bg-[#90602f]",
  "bronze-outline": "border border-bronze text-bronze hover:bg-bronze hover:text-ivory",
};

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  type,
  ...rest
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = `inline-flex items-center justify-center gap-2 px-7 py-3 text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${styles[variant]} ${className}`;
  if (href) {
    const external = href.startsWith("http");
    return (
      <Link href={href} className={cls} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} className={cls} {...rest}>
      {children}
    </button>
  );
}
