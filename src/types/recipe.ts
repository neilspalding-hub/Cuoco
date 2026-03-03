export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Ingredient {
  amount: string;
  unit: string;
  item: string;
}

export interface MethodStep {
  step: number;
  instruction: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  cuisine: string;
  difficulty: Difficulty;
  prepTime: number;
  cookTime: number;
  servings: number;
  calories: number;
  rating: number;
  ratingCount: number;
  ingredients: Ingredient[];
  method: MethodStep[];
  sourceUrl: string;
  sourceName: string;
  tags: string[];
}
