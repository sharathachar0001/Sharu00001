export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-block text-xs uppercase tracking-[0.3em] text-bronze ${className}`}>
      {children}
    </span>
  );
}
