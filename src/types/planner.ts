export type DietPreference = "vegetarian" | "vegan" | "non-vegetarian";
export type TimeAvailable = 15 | 30 | 60;
export type MealType = "breakfast" | "lunch" | "dinner";

export interface Meal {
  id: string;
  name: string;
  type: MealType;
  diet: DietPreference[];
  timeMinutes: TimeAvailable;
  ingredients: string[];
  costPerPerson: number;
  instructions: string[];
  nutritionNote: string;
}

export interface Substitution {
  ingredient: string;
  alternatives: string[];
  note: string;
}

export interface UserInputs {
  dailyBudget: number;
  dietPreference: DietPreference;
  numberOfPeople: number;
  timeAvailable: TimeAvailable;
  availableIngredients: string[];
}

export interface MealPlan {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
}

export interface GroceryItem {
  name: string;
  neededFor: MealType[];
}

export interface BudgetReport {
  estimatedCost: number;
  userBudget: number;
  isWithinBudget: boolean;
  difference: number;
  suggestions: string[];
}

export interface PlannerResult {
  mealPlan: MealPlan;
  groceryList: GroceryItem[];
  substitutions: Substitution[];
  budgetReport: BudgetReport;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof UserInputs, string>>;
}
