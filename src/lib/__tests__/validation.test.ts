import { parseAvailableIngredients } from "@/lib/normalization";
import { validateUserInputs } from "@/lib/validation";

describe("input validation", () => {
  it("accepts valid planner inputs", () => {
    const result = validateUserInputs({
      dailyBudget: 500,
      dietPreference: "vegan",
      numberOfPeople: 3,
      timeAvailable: 60,
      availableIngredients: ["rice"]
    });

    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("rejects invalid budget, people count, diet, and time", () => {
    const result = validateUserInputs({
      dailyBudget: 0,
      dietPreference: "invalid",
      numberOfPeople: 0,
      timeAvailable: 45,
      availableIngredients: []
    } as never);

    expect(result.isValid).toBe(false);
    expect(result.errors.dailyBudget).toBeDefined();
    expect(result.errors.numberOfPeople).toBeDefined();
    expect(result.errors.dietPreference).toBeDefined();
    expect(result.errors.timeAvailable).toBeDefined();
  });

  it("normalizes comma-separated ingredients", () => {
    expect(parseAvailableIngredients(" Rice, rice,  Tomato  Sauce ,,")).toEqual(["rice", "tomato sauce"]);
  });
});
