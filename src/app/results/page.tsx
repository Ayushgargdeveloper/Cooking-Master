"use client";

import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { BudgetCard } from "@/components/BudgetCard";
import { ErrorState } from "@/components/ErrorState";
import { GroceryListCard } from "@/components/GroceryListCard";
import { LoadingState } from "@/components/LoadingState";
import { MealCard } from "@/components/MealCard";
import { SubstitutionCard } from "@/components/SubstitutionCard";
import { createPlannerResult } from "@/lib/planner";
import { parseAvailableIngredients } from "@/lib/normalization";
import { validateUserInputs } from "@/lib/validation";
import type { DietPreference, TimeAvailable, UserInputs } from "@/types/planner";

function parseInputs(searchParams: URLSearchParams): UserInputs {
  const time = Number(searchParams.get("time")) as TimeAvailable;
  return {
    dailyBudget: Number(searchParams.get("budget")),
    dietPreference: (searchParams.get("diet") ?? "vegetarian") as DietPreference,
    numberOfPeople: Number(searchParams.get("people")),
    timeAvailable: time,
    availableIngredients: parseAvailableIngredients(searchParams.get("ingredients") ?? "")
  };
}

function ResultsContent() {
  const searchParams = useSearchParams();
  const inputs = useMemo(() => parseInputs(new URLSearchParams(searchParams.toString())), [searchParams]);
  const validation = validateUserInputs(inputs);

  if (!validation.isValid) {
    return (
      <main className="min-h-screen bg-[#fbf7ef] px-4 py-8">
        <ErrorState title="Planner inputs need attention" message="Please return to the form and enter a valid budget, people count, diet, and time." />
      </main>
    );
  }

  const result = createPlannerResult(inputs);

  return (
    <main className="min-h-screen bg-[#fbf7ef]">
      <section className="relative overflow-hidden bg-[#17211b] text-white">
        <Image src="/images/kitchen-planner-hero.png" alt="" fill priority sizes="100vw" className="object-cover opacity-35" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,33,27,0.94),rgba(23,33,27,0.72),rgba(23,33,27,0.38))]" />
        <div className="relative mx-auto flex min-h-[300px] w-full max-w-7xl flex-col justify-end gap-4 px-4 pb-8 pt-20 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffe08a]">Your generated plan</p>
            <h1 className="mt-2 max-w-3xl text-3xl font-black sm:text-5xl">Today&apos;s cooking to-do list</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[#fff7e8]">
              A practical plan for {inputs.numberOfPeople} people, built from your {inputs.dietPreference} preference and {inputs.timeAvailable}-minute cooking window.
            </p>
          </div>
          <Link className="inline-flex min-h-11 w-fit items-center justify-center rounded-lg bg-[#d84a2b] px-5 py-3 text-sm font-black text-white shadow-lg shadow-[#000]/20 transition hover:bg-[#b93d23]" href="/">
            Edit inputs
          </Link>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="-mt-12 grid gap-5 lg:grid-cols-3">
          <MealCard meal={result.mealPlan.breakfast} />
          <MealCard meal={result.mealPlan.lunch} />
          <MealCard meal={result.mealPlan.dinner} />
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1fr_1fr]">
          <GroceryListCard items={result.groceryList} />
          <SubstitutionCard substitutions={result.substitutions} />
          <BudgetCard report={result.budgetReport} />
        </div>
      </section>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<LoadingState message="Preparing your cooking plan" />}>
      <ResultsContent />
    </Suspense>
  );
}
