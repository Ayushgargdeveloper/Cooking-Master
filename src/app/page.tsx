import Image from "next/image";
import { UserInputForm } from "@/components/UserInputForm";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#fbf7ef]">
      <section className="relative isolate min-h-screen overflow-hidden">
        <Image src="/images/kitchen-planner-hero.png" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,33,27,0.88)_0%,rgba(23,33,27,0.68)_42%,rgba(23,33,27,0.18)_100%)]" />
        <div className="relative mx-auto grid min-h-screen w-full max-w-7xl gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-10">
          <div className="flex flex-col justify-center pb-4 text-white">
            <p className="mb-4 w-fit rounded-full border border-white/35 bg-white/12 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#fff5d8] backdrop-blur">
              GDG PromptWars warm-up
            </p>
            <h1 className="max-w-xl text-4xl font-black leading-tight sm:text-6xl">
              Cooking To-Do Planner
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#fff7e8] sm:text-lg">
              Turn pantry odds, time limits, and a daily budget into a calm breakfast, lunch, and dinner plan.
            </p>
            <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-3" aria-label="Planner outputs">
              {[
                ["3", "meals"],
                ["0", "external APIs"],
                ["1", "grocery list"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-lg border border-white/25 bg-white/14 px-4 py-4 shadow-sm backdrop-blur">
                  <span className="block text-2xl font-black text-[#ffe08a]">{value}</span>
                  <span className="mt-1 block text-sm font-bold text-white">{label}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-2 text-sm font-semibold text-[#fff7e8]" aria-label="Planner capabilities">
              {["Meal planning", "Budget check", "Ingredient swaps"].map((item) => (
                <span key={item} className="rounded-full bg-[#17211b]/45 px-3 py-2 ring-1 ring-white/20">{item}</span>
              ))}
            </div>
          </div>
          <UserInputForm />
        </div>
      </section>
    </main>
  );
}
