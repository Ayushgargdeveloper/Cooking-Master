import type { Meal } from "@/types/planner";

export const meals: Meal[] = [
  {
    id: "oats-banana-bowl",
    name: "Banana Oats Bowl",
    type: "breakfast",
    diet: ["vegetarian", "vegan", "non-vegetarian"],
    timeMinutes: 15,
    ingredients: ["oats", "banana", "milk", "peanut butter", "cinnamon"],
    costPerPerson: 55,
    instructions: ["Simmer oats with milk.", "Top with sliced banana, peanut butter, and cinnamon."],
    nutritionNote: "Fiber-rich breakfast with slow-release energy."
  },
  {
    id: "paneer-toast",
    name: "Paneer Veg Toast",
    type: "breakfast",
    diet: ["vegetarian", "non-vegetarian"],
    timeMinutes: 15,
    ingredients: ["bread", "paneer", "tomato", "onion", "capsicum"],
    costPerPerson: 70,
    instructions: ["Mash paneer with chopped vegetables.", "Toast the filling between bread slices."],
    nutritionNote: "Protein-focused breakfast with crisp vegetables."
  },
  {
    id: "tofu-scramble",
    name: "Tofu Scramble Wrap",
    type: "breakfast",
    diet: ["vegan"],
    timeMinutes: 30,
    ingredients: ["tofu", "tortilla", "onion", "spinach", "turmeric"],
    costPerPerson: 85,
    instructions: ["Scramble tofu with onion, spinach, and turmeric.", "Roll into warm tortillas."],
    nutritionNote: "Plant protein with iron-rich greens."
  },
  {
    id: "egg-bhurji",
    name: "Egg Bhurji Toast",
    type: "breakfast",
    diet: ["non-vegetarian"],
    timeMinutes: 15,
    ingredients: ["eggs", "bread", "onion", "tomato", "coriander"],
    costPerPerson: 65,
    instructions: ["Cook eggs with onion and tomato.", "Serve over toast with coriander."],
    nutritionNote: "Quick high-protein start to the day."
  },
  {
    id: "dal-rice",
    name: "Dal Rice Bowl",
    type: "lunch",
    diet: ["vegetarian", "vegan", "non-vegetarian"],
    timeMinutes: 30,
    ingredients: ["rice", "lentils", "tomato", "onion", "cumin"],
    costPerPerson: 90,
    instructions: ["Pressure cook lentils with tomato and cumin.", "Serve with steamed rice."],
    nutritionNote: "Balanced carbs and protein for a steady afternoon."
  },
  {
    id: "chickpea-salad",
    name: "Chickpea Power Salad",
    type: "lunch",
    diet: ["vegetarian", "vegan", "non-vegetarian"],
    timeMinutes: 15,
    ingredients: ["chickpeas", "cucumber", "tomato", "lemon", "olive oil"],
    costPerPerson: 95,
    instructions: ["Toss chickpeas with chopped vegetables.", "Dress with lemon and olive oil."],
    nutritionNote: "Fresh, filling, and rich in plant protein."
  },
  {
    id: "paneer-quinoa",
    name: "Paneer Quinoa Bowl",
    type: "lunch",
    diet: ["vegetarian", "non-vegetarian"],
    timeMinutes: 60,
    ingredients: ["quinoa", "paneer", "spinach", "tomato", "yogurt"],
    costPerPerson: 145,
    instructions: ["Cook quinoa until fluffy.", "Top with sauteed paneer, spinach, tomato, and yogurt."],
    nutritionNote: "Higher-protein bowl for a longer cooking window."
  },
  {
    id: "chicken-rice",
    name: "Chicken Veg Rice",
    type: "lunch",
    diet: ["non-vegetarian"],
    timeMinutes: 30,
    ingredients: ["chicken", "rice", "carrot", "beans", "ginger"],
    costPerPerson: 155,
    instructions: ["Cook chicken with ginger and vegetables.", "Fold through cooked rice."],
    nutritionNote: "Lean protein with vegetables and grains."
  },
  {
    id: "veg-khichdi",
    name: "Vegetable Khichdi",
    type: "dinner",
    diet: ["vegetarian", "vegan", "non-vegetarian"],
    timeMinutes: 30,
    ingredients: ["rice", "lentils", "carrot", "peas", "ghee"],
    costPerPerson: 80,
    instructions: ["Cook rice and lentils with vegetables.", "Finish with ghee or oil."],
    nutritionNote: "Comforting, light, and easy to digest."
  },
  {
    id: "vegan-curry",
    name: "Coconut Tofu Curry",
    type: "dinner",
    diet: ["vegan"],
    timeMinutes: 60,
    ingredients: ["tofu", "coconut milk", "rice", "broccoli", "curry powder"],
    costPerPerson: 135,
    instructions: ["Simmer tofu and broccoli in coconut curry.", "Serve with rice."],
    nutritionNote: "Creamy vegan dinner with satisfying protein."
  },
  {
    id: "paneer-roti",
    name: "Paneer Roti Plate",
    type: "dinner",
    diet: ["vegetarian", "non-vegetarian"],
    timeMinutes: 30,
    ingredients: ["paneer", "roti", "tomato", "onion", "spinach"],
    costPerPerson: 125,
    instructions: ["Cook paneer in tomato-onion spinach masala.", "Serve with warm roti."],
    nutritionNote: "Protein and greens in a familiar dinner plate."
  },
  {
    id: "fish-quinoa",
    name: "Fish Quinoa Dinner",
    type: "dinner",
    diet: ["non-vegetarian"],
    timeMinutes: 60,
    ingredients: ["fish", "quinoa", "lemon", "beans", "garlic"],
    costPerPerson: 190,
    instructions: ["Pan cook fish with lemon and garlic.", "Serve with quinoa and beans."],
    nutritionNote: "Omega-rich dinner with a lighter grain."
  }
];
