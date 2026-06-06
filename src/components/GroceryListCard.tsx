import type { GroceryItem } from "@/types/planner";

export function GroceryListCard({ items }: { items: GroceryItem[] }) {
  return (
    <section className="rounded-lg border border-[#eadfce] bg-white p-5 shadow-xl shadow-[#7a5a36]/10" aria-labelledby="grocery-heading">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#d84a2b]">Shop smart</p>
      <h2 id="grocery-heading" className="mt-2 text-xl font-black text-[#17211b]">Missing grocery list</h2>
      <p className="mt-2 text-sm leading-6 text-[#59665f]">Only ingredients not listed in your pantry are shown.</p>
      {items.length === 0 ? (
        <p className="mt-5 rounded-lg bg-[#e7f3ef] p-4 text-sm font-bold text-[#16634f]">You already have every required ingredient.</p>
      ) : (
        <ul className="mt-5 space-y-3">
          {items.map((item) => (
            <li key={item.name} className="rounded-lg border border-[#eadfce] bg-[#fffaf2] p-3">
              <span className="block text-sm font-bold capitalize text-[#25352c]">{item.name}</span>
              <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.12em] text-[#59665f]">For {item.neededFor.join(", ")}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
