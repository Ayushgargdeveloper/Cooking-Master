import type { Substitution } from "@/types/planner";

export const substitutionCatalog: Substitution[] = [
  { ingredient: "milk", alternatives: ["almond milk", "soy milk", "oat milk"], note: "Use the same quantity for oats, curries, or smoothies." },
  { ingredient: "paneer", alternatives: ["tofu", "chickpeas", "tempeh"], note: "Tofu works best for vegan plans and absorbs spices well." },
  { ingredient: "rice", alternatives: ["quinoa", "millets", "cauliflower rice"], note: "Quinoa raises protein while millets can reduce cost." },
  { ingredient: "ghee", alternatives: ["olive oil", "coconut oil", "neutral cooking oil"], note: "Use oil for vegan meals." },
  { ingredient: "yogurt", alternatives: ["coconut yogurt", "cashew cream", "lemon dressing"], note: "Choose coconut yogurt for a dairy-free bowl." },
  { ingredient: "eggs", alternatives: ["tofu", "chickpea flour", "paneer"], note: "Tofu or chickpea flour can mimic a scramble texture." },
  { ingredient: "chicken", alternatives: ["paneer", "tofu", "mushrooms"], note: "Use paneer for vegetarian plans or tofu for vegan plans." },
  { ingredient: "fish", alternatives: ["tofu", "paneer", "chickpeas"], note: "Lemon and garlic keep the same bright flavor profile." },
  { ingredient: "quinoa", alternatives: ["rice", "millets", "couscous"], note: "Rice is usually the most budget-friendly swap." },
  { ingredient: "bread", alternatives: ["roti", "tortilla", "rice cakes"], note: "Roti keeps the meal pantry-friendly." }
];
