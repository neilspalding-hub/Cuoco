import { create } from 'zustand';
import { Recipe, Difficulty } from '../types/recipe';
import { mockRecipes } from '../data/mockRecipes';

interface FilterState {
  cuisines: string[];
  difficulty: Difficulty[];
  maxCookTime: number | null;
}

interface RecipeStore {
  deck: Recipe[];
  cookbook: Recipe[];
  bin: Recipe[];
  filters: FilterState;
  swipeRight: (recipe: Recipe) => void;
  swipeLeft: (recipe: Recipe) => void;
  removeFromCookbook: (id: string) => void;
  resetDeck: () => void;
  setFilters: (f: Partial<FilterState>) => void;
  getFilteredDeck: () => Recipe[];
}

const defaultFilters: FilterState = { cuisines: [], difficulty: [], maxCookTime: null };

export const useRecipeStore = create<RecipeStore>((set, get) => ({
  deck: [...mockRecipes],
  cookbook: [],
  bin: [],
  filters: defaultFilters,

  swipeRight: (recipe) =>
    set((s) => ({
      deck: s.deck.filter((r) => r.id !== recipe.id),
      cookbook: s.cookbook.some((r) => r.id === recipe.id)
        ? s.cookbook
        : [recipe, ...s.cookbook],
    })),

  swipeLeft: (recipe) =>
    set((s) => ({
      deck: s.deck.filter((r) => r.id !== recipe.id),
      bin: [recipe, ...s.bin],
    })),

  removeFromCookbook: (id) =>
    set((s) => ({ cookbook: s.cookbook.filter((r) => r.id !== id) })),

  resetDeck: () =>
    set((s) => ({
      deck: mockRecipes.filter((r) => !s.cookbook.some((c) => c.id === r.id)),
      bin: [],
    })),

  setFilters: (f) => set((s) => ({ filters: { ...s.filters, ...f } })),

  getFilteredDeck: () => {
    const { deck, filters } = get();
    return deck.filter((r) => {
      if (filters.cuisines.length && !filters.cuisines.includes(r.cuisine)) return false;
      if (filters.difficulty.length && !filters.difficulty.includes(r.difficulty)) return false;
      if (filters.maxCookTime && r.prepTime + r.cookTime > filters.maxCookTime) return false;
      return true;
    });
  },
}));
