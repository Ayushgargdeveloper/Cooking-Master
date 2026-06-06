import type { UserInputs, ValidationResult } from "@/types/planner";

export function validateUserInputs(inputs: UserInputs): ValidationResult {
  const errors: ValidationResult["errors"] = {};

  if (!Number.isFinite(inputs.dailyBudget) || inputs.dailyBudget <= 0) {
    errors.dailyBudget = "Enter a daily budget greater than 0.";
  }

  if (!Number.isInteger(inputs.numberOfPeople) || inputs.numberOfPeople < 1 || inputs.numberOfPeople > 20) {
    errors.numberOfPeople = "Enter between 1 and 20 people.";
  }

  if (![15, 30, 60].includes(inputs.timeAvailable)) {
    errors.timeAvailable = "Choose an available cooking time.";
  }

  if (!["vegetarian", "vegan", "non-vegetarian"].includes(inputs.dietPreference)) {
    errors.dietPreference = "Choose a diet preference.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
