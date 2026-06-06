import type { Substitution } from "@/types/planner";

export function SubstitutionCard({ substitutions }: { substitutions: Substitution[] }) {
  return (
    <section className="rounded-lg border border-[#eadfce] bg-white p-5 shadow-xl shadow-[#7a5a36]/10" aria-labelledby="substitution-heading">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#1d7c65]">Flexible swaps</p>
      <h2 id="substitution-heading" className="mt-2 text-xl font-black text-[#17211b]">Ingredient substitutions</h2>
      <p className="mt-2 text-sm leading-6 text-[#59665f]">Use these swaps when an item is unavailable or too expensive.</p>
      {substitutions.length === 0 ? (
        <p className="mt-5 rounded-lg bg-[#eef0f2] p-4 text-sm font-bold text-[#405047]">No substitution needed for the missing items.</p>
      ) : (
        <ul className="mt-5 space-y-3">
          {substitutions.map((substitution) => (
            <li key={substitution.ingredient} className="rounded-lg border border-[#eadfce] bg-[#fffaf2] p-3">
              <span className="block text-sm font-bold capitalize text-[#25352c]">{substitution.ingredient}</span>
              <span className="mt-1 block text-sm text-[#405047]">{substitution.alternatives.join(" / ")}</span>
              <span className="mt-2 block text-xs leading-5 text-[#59665f]">{substitution.note}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
