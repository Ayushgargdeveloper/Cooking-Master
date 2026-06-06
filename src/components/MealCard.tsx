import type { Meal } from "@/types/planner";

const typeLabel = {
  breakfast: "Breakfast Plan",
  lunch: "Lunch Plan",
  dinner: "Dinner Plan"
};

const typeAccent = {
  breakfast: "from-[#ffe5a3] to-[#fff8dd] text-[#7a3b00]",
  lunch: "from-[#c9f2de] to-[#f2fff8] text-[#165c48]",
  dinner: "from-[#f6c8bd] to-[#fff4ef] text-[#8f2f1d]"
};

export function MealCard({ meal }: { meal: Meal }) {
  return (
    <article className="overflow-hidden rounded-lg border border-white/80 bg-white shadow-xl shadow-[#7a5a36]/10">
      <div className={`bg-gradient-to-br ${typeAccent[meal.type]} p-5`}>
        <p className="text-sm font-black uppercase tracking-[0.14em]">{typeLabel[meal.type]}</p>
        <h2 className="mt-2 text-2xl font-black text-[#17211b]">{meal.name}</h2>
      </div>
      <div className="p-5">
        <div className="flex flex-wrap gap-2 text-xs font-bold text-[#25352c]">
          <span className="rounded-full bg-[#e7f3ef] px-3 py-1.5">{meal.timeMinutes} min</span>
          <span className="rounded-full bg-[#fff0d5] px-3 py-1.5">INR {meal.costPerPerson}/person</span>
        </div>
        <p className="mt-4 text-sm leading-6 text-[#59665f]">{meal.nutritionNote}</p>
        <h3 className="mt-5 text-sm font-bold text-[#25352c]">Cooking tasks</h3>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-[#405047]">
          {meal.instructions.map((instruction) => <li key={instruction}>{instruction}</li>)}
        </ol>
        <h3 className="mt-5 text-sm font-bold text-[#25352c]">Ingredients</h3>
        <ul className="mt-2 flex flex-wrap gap-2">
          {meal.ingredients.map((ingredient) => (
            <li key={ingredient} className="rounded-md border border-[#eadfce] bg-[#fffaf2] px-2 py-1 text-xs font-bold text-[#405047]">{ingredient}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
