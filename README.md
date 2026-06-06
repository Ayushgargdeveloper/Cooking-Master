# 1. Project Overview

Cooking To-Do Planner is a production-ready, frontend-only AI-style micro-app for the GDG PromptWars warm-up challenge. It generates a personalized breakfast, lunch, and dinner plan from local static datasets, then derives a missing-only grocery list, ingredient substitutions, and a budget feasibility report.

The app uses Next.js 15 App Router, TypeScript, Tailwind CSS, React Hooks, Jest, and React Testing Library. It has no database, no authentication, no external APIs, and exports static files for Firebase Hosting on Google Cloud.

# 2. Architecture Diagram

```mermaid
flowchart TD
  A["Home Page: UserInputForm"] --> B["URL query state"]
  B --> C["Results Page"]
  C --> D["createPlannerResult"]
  D --> E["Meal generation"]
  D --> F["Grocery calculation"]
  D --> G["Substitution lookup"]
  D --> H["Budget calculation"]
  E --> I["Static meal dataset"]
  G --> J["Static substitution dataset"]
  F --> K["Results cards"]
  H --> K
```

# 3. Folder Structure

```text
.
|-- firebase.json
|-- next.config.ts
|-- package.json
|-- README.md
|-- src
|   |-- app
|   |   |-- globals.css
|   |   |-- layout.tsx
|   |   |-- page.tsx
|   |   `-- results/page.tsx
|   |-- components
|   |   |-- BudgetCard.tsx
|   |   |-- ErrorState.tsx
|   |   |-- GroceryListCard.tsx
|   |   |-- LoadingState.tsx
|   |   |-- MealCard.tsx
|   |   |-- SubstitutionCard.tsx
|   |   |-- UserInputForm.tsx
|   |   `-- __tests__/UserInputForm.test.tsx
|   |-- data
|   |   |-- meals.ts
|   |   `-- substitutions.ts
|   |-- lib
|   |   |-- normalization.ts
|   |   |-- planner.ts
|   |   |-- validation.ts
|   |   `-- __tests__
|   |-- types/planner.ts
```

# 4. Development Phases

1. Project Setup: Next.js 15, strict TypeScript, Tailwind, ESLint, Jest, Firebase static export.
2. UI Development: Home and Results pages with reusable cards and responsive layouts.
3. Business Logic: Pure reusable utility functions for planning, groceries, substitutions, budget, and validation.
4. Accessibility: Semantic structure, labels, fieldsets, ARIA error/status states, keyboard-safe controls.
5. Testing: Unit and component coverage for core logic and form behavior.
6. Deployment: Static export through `next build` and Firebase Hosting from `out`.

# 5. Detailed Checklist for Each Phase

Phase 1:
- Next.js App Router configured.
- Tailwind CSS configured.
- Strict TypeScript configured.
- ESLint configured with generated output ignored.

Phase 2:
- Home Page implemented.
- Results Page implemented.
- UserInputForm, MealCard, GroceryListCard, SubstitutionCard, BudgetCard, LoadingState, and ErrorState implemented.
- Responsive mobile, tablet, and desktop grids implemented.

Phase 3:
- Meal generation is deterministic and type safe.
- Grocery list compares required and available ingredients.
- Substitutions are catalog-based and local.
- Budget report calculates estimated cost and savings suggestions.

Phase 4:
- Inputs have visible labels.
- Diet options use fieldset and legend.
- Validation errors use `aria-invalid` and `aria-describedby`.
- Result status uses `role="status"`.

Phase 5:
- Meal generator tests added.
- Grocery generator tests added.
- Budget logic tests added.
- Input validation tests added.
- UserInputForm component tests added.

Phase 6:
- `next.config.ts` exports static output.
- `firebase.json` serves `out`.
- Production build verified.
- Production dependency audit verified.

# 6. TypeScript Interfaces

Core interfaces are defined in `src/types/planner.ts`: `UserInputs`, `Meal`, `MealPlan`, `GroceryItem`, `Substitution`, `BudgetReport`, `PlannerResult`, and `ValidationResult`.

# 7. Static JSON Dataset Structure

Static datasets are implemented as typed local arrays:

```ts
Meal {
  id;
  name;
  type;
  diet;
  timeMinutes;
  ingredients;
  costPerPerson;
  instructions;
  nutritionNote;
}

Substitution {
  ingredient;
  alternatives;
  note;
}
```

# 8. UI Components

- `UserInputForm`: Collects budget, diet, people count, time, and available ingredients.
- `MealCard`: Displays each meal plan and cooking tasks.
- `GroceryListCard`: Displays only missing grocery items.
- `SubstitutionCard`: Displays local ingredient swaps.
- `BudgetCard`: Displays estimated cost, budget comparison, and cost-saving suggestions.
- `LoadingState`: Accessible pending UI.
- `ErrorState`: Accessible validation fallback UI.

# 9. Utility Functions

- `parseAvailableIngredients`: Normalizes comma-separated pantry input.
- `validateUserInputs`: Returns structured validation errors.
- `generateMealPlan`: Selects breakfast, lunch, and dinner.
- `calculateGroceryList`: Returns missing ingredients only.
- `generateSubstitutions`: Matches missing ingredients to local alternatives.
- `calculateBudget`: Produces estimated cost and feasibility report.
- `createPlannerResult`: Composes the full result.

# 10. Testing Strategy

Testing uses Jest and React Testing Library:

- Unit tests cover meal generation, grocery calculation, substitution lookup, budget logic, and validation edge cases.
- Component tests cover accessible form rendering, validation feedback, and results navigation.
- Verification commands:
  - `npm test -- --runInBand`
  - `npm run lint`
  - `npm run build`
  - `npm audit --omit=dev`

# 11. Firebase Deployment Guide

1. Install Firebase CLI if needed: `npm install -g firebase-tools`
2. Log in: `firebase login`
3. Set your project: `firebase use <project-id>`
4. Build static output: `npm run build`
5. Deploy: `firebase deploy --only hosting`

The app is configured for static Firebase Hosting with `out` as the public directory.

# 12. Complete Implementation Plan

The current implementation is complete for the requested warm-up challenge. It is frontend-only, deterministic, deployable as static output, and aligned with the evaluation criteria:

- Code Quality: Modular components, typed domain model, pure business logic.
- Security: No external app APIs, no auth surface, no database, production audit clean with dependency override.
- Efficiency: Static datasets and client-side calculation without network calls.
- Testing: 11 passing tests across utility and component behavior.
- Accessibility: Semantic HTML, labels, keyboard-friendly controls, and ARIA feedback.
- Problem Alignment: Generates meal plans, missing groceries, substitutions, and budget feasibility from user inputs.
