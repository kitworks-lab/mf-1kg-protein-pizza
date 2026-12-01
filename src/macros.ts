export type Ingredient = {
  readonly label: string;
  readonly grams: number;
  readonly proteinPer100g: number;
  readonly source: string;
};

export const INGREDIENTS: readonly Ingredient[] = [
  { label: "bread flour", grams: 250, proteinPer100g: 11.98, source: "USDA SR 20083 wheat flour, bread" },
  { label: "0% Greek yogurt", grams: 280, proteinPer100g: 10.19, source: "USDA SR 01256 Greek yogurt, plain, nonfat" },
  { label: "baking powder", grams: 10, proteinPer100g: 0, source: "USDA SR 18369 baking powder" },
  { label: "passata", grams: 100, proteinPer100g: 1.65, source: "USDA SR 11547 tomato puree, canned" },
  { label: "cottage cheese", grams: 80, proteinPer100g: 12.39, source: "USDA SR 01016 cottage cheese, lowfat 1%" },
  { label: "low-moisture mozzarella", grams: 160, proteinPer100g: 23.75, source: "USDA SR mozzarella, low moisture, part-skim" },
  { label: "seared chicken breast", grams: 70, proteinPer100g: 31.02, source: "USDA SR 05064 chicken breast, meat only, cooked" },
  { label: "turkey pepperoni", grams: 30, proteinPer100g: 30, source: "Hormel turkey pepperoni label: 9 g per 30 g" },
  { label: "Parmesan", grams: 20, proteinPer100g: 28.42, source: "USDA SR 01032 Parmesan, grated" },
];

export const SLICES = 8;

export function totalGrams(items: readonly Ingredient[] = INGREDIENTS): number {
  return items.reduce((sum, item) => sum + item.grams, 0);
}

export function totalProtein(items: readonly Ingredient[] = INGREDIENTS): number {
  return items.reduce((sum, item) => sum + (item.grams * item.proteinPer100g) / 100, 0);
}

export function proteinPerSlice(items: readonly Ingredient[] = INGREDIENTS): number {
  return totalProtein(items) / SLICES;
}
