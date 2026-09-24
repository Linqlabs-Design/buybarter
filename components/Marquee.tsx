export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="bg-marquee text-white text-xs font-bold px-4 py-2 flex justify-between gap-4 overflow-hidden whitespace-nowrap">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
