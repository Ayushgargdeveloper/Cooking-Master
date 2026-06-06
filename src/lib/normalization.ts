export function normalizeIngredient(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function parseAvailableIngredients(value: string): string[] {
  return Array.from(
    new Set(
      value
        .split(",")
        .map(normalizeIngredient)
        .filter(Boolean)
    )
  );
}
