import { meals } from "@/data/meals";
import { substitutionCatalog } from "@/data/substitutions";
import type { BudgetReport, GroceryItem, Meal, MealPlan, MealType, PlannerResult, Substitution, UserInputs } from "@/types/planner";
import { normalizeIngredient } from "@/lib/normalization";

const mealTypes: MealType[] = ["breakfast", "lunch", "dinner"];

function ingredientMatchScore(meal: Meal, availableIngredients: Set<string>): number {
  return meal.ingredients.reduce((score, ingredient) => {
    return availableIngredients.has(normalizeIngredient(ingredient)) ? score + 1 : score;
  }, 0);
}

function selectMeal(type: MealType, inputs: UserInputs): Meal {
  const available = new Set(inputs.availableIngredients.map(normalizeIngredient));
  const candidates = meals
    .filter((meal) => meal.type === type)
    .filter((meal) => meal.diet.includes(inputs.dietPreference))
    .filter((meal) => meal.timeMinutes <= inputs.timeAvailable)
    .sort((a, b) => {
      const scoreDifference = ingredientMatchScore(b, available) - ingredientMatchScore(a, available);
      if (scoreDifference !== 0) return scoreDifference;
      return a.costPerPerson - b.costPerPerson;
    });

  if (candidates.length > 0) {
    return candidates[0];
  }

  const fallback = meals.find((meal) => meal.type === type && meal.diet.includes(inputs.dietPreference));
  if (!fallback) {
    throw new Error(`No ${type} meal found for ${inputs.dietPreference}.`);
  }

  return fallback;
}

export function generateMealPlan(inputs: UserInputs): MealPlan {
  return {
    breakfast: selectMeal("breakfast", inputs),
    lunch: selectMeal("lunch", inputs),
    dinner: selectMeal("dinner", inputs)
  };
}

export function calculateGroceryList(mealPlan: MealPlan, availableIngredients: string[]): GroceryItem[] {
  const available = new Set(availableIngredients.map(normalizeIngredient));
  const missing = new Map<string, Set<MealType>>();

  mealTypes.forEach((type) => {
    mealPlan[type].ingredients.forEach((ingredient) => {
      const normalized = normalizeIngredient(ingredient);
      if (!available.has(normalized)) {
        const neededFor = missing.get(normalized) ?? new Set<MealType>();
        neededFor.add(type);
        missing.set(normalized, neededFor);
      }
    });
  });

  return Array.from(missing.entries())
    .map(([name, neededFor]) => ({ name, neededFor: Array.from(neededFor) }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function generateSubstitutions(groceryList: GroceryItem[]): Substitution[] {
  const required = new Set(groceryList.map((item) => normalizeIngredient(item.name)));
  return substitutionCatalog.filter((substitution) => required.has(normalizeIngredient(substitution.ingredient)));
}

export function calculateBudget(mealPlan: MealPlan, inputs: UserInputs): BudgetReport {
  const estimatedCost = mealTypes.reduce((total, type) => {
    return total + mealPlan[type].costPerPerson * inputs.numberOfPeople;
  }, 0);
  const difference = inputs.dailyBudget - estimatedCost;
  const isWithinBudget = difference >= 0;

  return {
    estimatedCost,
    userBudget: inputs.dailyBudget,
    isWithinBudget,
    difference: Math.abs(difference),
    suggestions: isWithinBudget
      ? ["Use leftover vegetables across lunch and dinner.", "Buy staples like rice, lentils, and oats in bulk."]
      : ["Choose rice or millets instead of quinoa.", "Swap paneer or meat for lentils, chickpeas, or tofu.", "Reuse one base gravy across lunch and dinner."]
  };
}

export function createPlannerResult(inputs: UserInputs): PlannerResult {
  const mealPlan = generateMealPlan(inputs);
  const groceryList = calculateGroceryList(mealPlan, inputs.availableIngredients);

  return {
    mealPlan,
    groceryList,
    substitutions: generateSubstitutions(groceryList),
    budgetReport: calculateBudget(mealPlan, inputs)
  };
}
