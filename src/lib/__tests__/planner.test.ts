import { calculateBudget, calculateGroceryList, createPlannerResult, generateMealPlan, generateSubstitutions } from "@/lib/planner";
import type { MealPlan, UserInputs } from "@/types/planner";

const baseInputs: UserInputs = {
  dailyBudget: 600,
  dietPreference: "vegetarian",
  numberOfPeople: 2,
  timeAvailable: 30,
  availableIngredients: ["rice", "lentils", "tomato"]
};

describe("planner utilities", () => {
  it("generates breakfast, lunch, and dinner for selected constraints", () => {
    const plan = generateMealPlan(baseInputs);

    expect(plan.breakfast.type).toBe("breakfast");
    expect(plan.lunch.type).toBe("lunch");
    expect(plan.dinner.type).toBe("dinner");
    expect(plan.lunch.diet).toContain("vegetarian");
  });

  it("only returns grocery ingredients missing from available ingredients", () => {
    const mealPlan: MealPlan = {
      breakfast: {
        id: "test-breakfast",
        name: "Test Breakfast",
        type: "breakfast",
        diet: ["vegetarian"],
        timeMinutes: 15,
        ingredients: ["rice", "milk"],
        costPerPerson: 10,
        instructions: ["Cook"],
        nutritionNote: "Test"
      },
      lunch: {
        id: "test-lunch",
        name: "Test Lunch",
        type: "lunch",
        diet: ["vegetarian"],
        timeMinutes: 15,
        ingredients: ["lentils", "milk"],
        costPerPerson: 10,
        instructions: ["Cook"],
        nutritionNote: "Test"
      },
      dinner: {
        id: "test-dinner",
        name: "Test Dinner",
        type: "dinner",
        diet: ["vegetarian"],
        timeMinutes: 15,
        ingredients: ["paneer"],
        costPerPerson: 10,
        instructions: ["Cook"],
        nutritionNote: "Test"
      }
    };

    expect(calculateGroceryList(mealPlan, ["rice", "lentils"])).toEqual([
      { name: "milk", neededFor: ["breakfast", "lunch"] },
      { name: "paneer", neededFor: ["dinner"] }
    ]);
  });

  it("generates substitutions only for missing catalog ingredients", () => {
    const substitutions = generateSubstitutions([
      { name: "milk", neededFor: ["breakfast"] },
      { name: "unknown ingredient", neededFor: ["dinner"] }
    ]);

    expect(substitutions).toHaveLength(1);
    expect(substitutions[0].alternatives).toContain("almond milk");
  });

  it("calculates within-budget and over-budget reports", () => {
    const plan = generateMealPlan(baseInputs);
    const withinBudget = calculateBudget(plan, { ...baseInputs, dailyBudget: 1000 });
    const overBudget = calculateBudget(plan, { ...baseInputs, dailyBudget: 50 });

    expect(withinBudget.isWithinBudget).toBe(true);
    expect(overBudget.isWithinBudget).toBe(false);
    expect(overBudget.suggestions).toContain("Choose rice or millets instead of quinoa.");
  });

  it("creates a complete planner result", () => {
    const result = createPlannerResult(baseInputs);

    expect(result.mealPlan.breakfast).toBeDefined();
    expect(result.groceryList.every((item) => !baseInputs.availableIngredients.includes(item.name))).toBe(true);
    expect(result.budgetReport.userBudget).toBe(600);
  });
});
