const items = [
  ["What is Buybarter?", "A marketplace where you can trade goods and services without needing cash."],
  ["How does Buybarter work?", "List what you have, browse what you want, agree a deal and deliver."],
  ["Is bartering really allowed in Nigeria?", "Placeholder answer. Real copy comes from the live site."],
  ["What kind of things can I trade or barter?", "Anything in the categories above, from phones to furniture to services."],
];

export function Faq() {
  return (
    <div className="divide-y divide-line border border-line rounded-bb bg-card">
      {items.map(([q, a]) => (
        <details key={q} className="px-5 py-4 group">
          <summary className="cursor-pointer font-bold list-none flex justify-between">
            {q}<span className="text-accent group-open:rotate-45 transition-transform">+</span>
          </summary>
          <p className="mt-2 text-sm text-ink-soft">{a}</p>
        </details>
      ))}
    </div>
  );
}
