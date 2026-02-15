
export interface Ingredient {
  id: string;
  name: string;
}

export interface Recipe {
  id: string;
  title: string;
  prepTime: string;
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
  ingredients: string[];
  missingIngredients: string[];
  instructions: string[];
  tips?: string;
  alternatives?: { [key: string]: string };
  isVegetarian: boolean;
  isGlutenFree: boolean;
  isBudget: boolean;
  isQuick: boolean;
}

export interface SearchFilters {
  vegetarian: boolean;
  glutenFree: boolean;
  quick: boolean;
  budget: boolean;
  fridgeMode: boolean;
}
