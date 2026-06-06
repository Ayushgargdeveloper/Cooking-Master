import type { BudgetReport } from "@/types/planner";

export function BudgetCard({ report }: { report: BudgetReport }) {
  return (
    <section className="rounded-lg border border-[#eadfce] bg-white p-5 shadow-xl shadow-[#7a5a36]/10" aria-labelledby="budget-heading">
      <p className="text-xs font-black uppercase tracking-[0.16em] text-[#9a4a05]">Money check</p>
      <h2 id="budget-heading" className="mt-2 text-xl font-black text-[#17211b]">Budget feasibility</h2>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-[#fffaf2] p-3 ring-1 ring-[#eadfce]">
          <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#59665f]">Estimated</span>
          <span className="mt-1 block text-2xl font-black text-[#17211b]">INR {report.estimatedCost}</span>
        </div>
        <div className="rounded-lg bg-[#fffaf2] p-3 ring-1 ring-[#eadfce]">
          <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#59665f]">Budget</span>
          <span className="mt-1 block text-2xl font-black text-[#17211b]">INR {report.userBudget}</span>
        </div>
      </div>
      <p className={`mt-4 rounded-lg p-4 text-sm font-black ${report.isWithinBudget ? "bg-[#e7f3ef] text-[#16634f]" : "bg-[#fff2e5] text-[#9a4a05]"}`} role="status">
        {report.isWithinBudget ? `Within budget by INR ${report.difference}` : `Over budget by INR ${report.difference}`}
      </p>
      <h3 className="mt-5 text-sm font-bold text-[#25352c]">Cost-saving suggestions</h3>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-[#405047]">
        {report.suggestions.map((suggestion) => <li key={suggestion}>{suggestion}</li>)}
      </ul>
    </section>
  );
}
