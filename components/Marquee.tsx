export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="bg-marquee text-white text-xs font-bold px-4 py-2 flex justify-between gap-4 overflow-hidden whitespace-nowrap w-full min-w-0">
      {items.map((t, n) => (
        <span key={t + n} className={n === 0 ? "" : "hidden sm:inline"}>{t}</span>
      ))}
    </div>
  );
}
