"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useId, useState } from "react";
import { parseAvailableIngredients } from "@/lib/normalization";
import { validateUserInputs } from "@/lib/validation";
import type { DietPreference, TimeAvailable, UserInputs } from "@/types/planner";

const dietOptions: Array<{ value: DietPreference; label: string }> = [
  { value: "vegetarian", label: "Vegetarian" },
  { value: "vegan", label: "Vegan" },
  { value: "non-vegetarian", label: "Non-Vegetarian" }
];

const timeOptions: Array<{ value: TimeAvailable; label: string }> = [
  { value: 15, label: "15 Minutes" },
  { value: 30, label: "30 Minutes" },
  { value: 60, label: "60 Minutes" }
];

export function UserInputForm() {
  const router = useRouter();
  const formId = useId();
  const [dailyBudget, setDailyBudget] = useState("600");
  const [dietPreference, setDietPreference] = useState<DietPreference>("vegetarian");
  const [numberOfPeople, setNumberOfPeople] = useState("2");
  const [timeAvailable, setTimeAvailable] = useState<TimeAvailable>(30);
  const [availableIngredients, setAvailableIngredients] = useState("rice, lentils, tomato");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const inputs: UserInputs = {
      dailyBudget: Number(dailyBudget),
      dietPreference,
      numberOfPeople: Number(numberOfPeople),
      timeAvailable,
      availableIngredients: parseAvailableIngredients(availableIngredients)
    };
    const validation = validateUserInputs(inputs);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const params = new URLSearchParams({
      budget: String(inputs.dailyBudget),
      diet: inputs.dietPreference,
      people: String(inputs.numberOfPeople),
      time: String(inputs.timeAvailable),
      ingredients: inputs.availableIngredients.join(",")
    });

    router.push(`/results/?${params.toString()}`);
  }

  return (
    <form aria-describedby={`${formId}-hint`} className="self-center rounded-lg border border-white/70 bg-white/95 p-5 shadow-2xl shadow-[#17211b]/25 backdrop-blur sm:p-7" onSubmit={handleSubmit}>
      <div className="mb-6 border-b border-[#eadfce] pb-5">
        <h2 className="text-2xl font-black text-[#17211b]">Plan your day</h2>
        <p id={`${formId}-hint`} className="mt-2 text-sm leading-6 text-[#5f6258]">
          Enter your constraints. Your plan is generated locally without external APIs.
        </p>
      </div>

      <div className="grid gap-5">
        <div>
          <label className="text-sm font-semibold text-[#25352c]" htmlFor={`${formId}-budget`}>Daily budget</label>
          <div className="mt-2 flex rounded-lg border border-[#cbbfae] bg-[#fffaf2] shadow-inner focus-within:border-[#1d7c65]">
            <span className="flex min-h-12 items-center border-r border-[#eadfce] px-3 text-sm font-bold text-[#9a4a05]">INR</span>
            <input id={`${formId}-budget`} inputMode="decimal" min="1" className="min-h-12 w-full rounded-lg bg-transparent px-3 text-base font-semibold outline-none" value={dailyBudget} onChange={(event) => setDailyBudget(event.target.value)} aria-invalid={Boolean(errors.dailyBudget)} aria-describedby={errors.dailyBudget ? `${formId}-budget-error` : undefined} />
          </div>
          {errors.dailyBudget ? <p id={`${formId}-budget-error`} className="mt-2 text-sm font-medium text-[#b42318]">{errors.dailyBudget}</p> : null}
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-[#25352c]">Diet preference</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {dietOptions.map((option) => (
              <label key={option.value} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-lg border border-[#cbbfae] bg-[#fffaf2] px-3 text-sm font-bold text-[#25352c] transition has-[:checked]:border-[#1d7c65] has-[:checked]:bg-[#e4f4ec] has-[:checked]:shadow-sm">
                <input className="h-4 w-4 accent-[#1d7c65]" type="radio" name="diet" value={option.value} checked={dietPreference === option.value} onChange={() => setDietPreference(option.value)} />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="text-sm font-semibold text-[#25352c]" htmlFor={`${formId}-people`}>Number of people</label>
            <input id={`${formId}-people`} inputMode="numeric" min="1" max="20" className="mt-2 min-h-12 w-full rounded-lg border border-[#cbbfae] bg-[#fffaf2] px-3 text-base font-semibold outline-none focus:border-[#1d7c65]" value={numberOfPeople} onChange={(event) => setNumberOfPeople(event.target.value)} aria-invalid={Boolean(errors.numberOfPeople)} aria-describedby={errors.numberOfPeople ? `${formId}-people-error` : undefined} />
            {errors.numberOfPeople ? <p id={`${formId}-people-error`} className="mt-2 text-sm font-medium text-[#b42318]">{errors.numberOfPeople}</p> : null}
          </div>

          <div>
            <label className="text-sm font-semibold text-[#25352c]" htmlFor={`${formId}-time`}>Time available</label>
            <select id={`${formId}-time`} className="mt-2 min-h-12 w-full rounded-lg border border-[#cbbfae] bg-[#fffaf2] px-3 text-base font-semibold outline-none focus:border-[#1d7c65]" value={timeAvailable} onChange={(event) => setTimeAvailable(Number(event.target.value) as TimeAvailable)}>
              {timeOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-[#25352c]" htmlFor={`${formId}-ingredients`}>Available ingredients</label>
          <textarea id={`${formId}-ingredients`} rows={4} className="mt-2 w-full rounded-lg border border-[#cbbfae] bg-[#fffaf2] px-3 py-3 text-base font-semibold outline-none focus:border-[#1d7c65]" value={availableIngredients} onChange={(event) => setAvailableIngredients(event.target.value)} placeholder="rice, lentils, tomato" />
          <p className="mt-2 text-sm text-[#5f6258]">Separate ingredients with commas.</p>
        </div>
      </div>

      <button className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#d84a2b] px-5 py-3 text-base font-black text-white shadow-lg shadow-[#d84a2b]/25 transition hover:bg-[#b93d23]" type="submit">
        Generate cooking plan
      </button>
    </form>
  );
}
