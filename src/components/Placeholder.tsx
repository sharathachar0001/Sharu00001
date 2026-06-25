// Tasteful placeholder used until real photography is dropped into /public.
// Swap usages for next/image once real assets exist (see CLAUDE.md).
export function Placeholder({
  label,
  className = "",
  rounded = false,
}: {
  label?: string;
  className?: string;
  rounded?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={label ?? "Placeholder image"}
      className={`vv-placeholder flex items-center justify-center overflow-hidden ${rounded ? "rounded-full" : ""} ${className}`}
    >
      {label ? (
        <span className="px-4 text-center text-[10px] uppercase tracking-[0.3em] text-ivory/70">
          {label}
        </span>
      ) : null}
    </div>
  );
}
