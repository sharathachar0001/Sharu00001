export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-4xl md:text-5xl text-bronze">{value}</div>
      <div className="mt-2 text-xs uppercase tracking-[0.25em] text-taupe">{label}</div>
    </div>
  );
}
