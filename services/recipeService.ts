
import { Recipe, SearchFilters } from "../types";
import { RECIPES_DB } from "../recipesData";

export const searchRecipesLocal = (userIngredients: string[], filters: SearchFilters, searchQuery: string = ""): Recipe[] => {
  const normalizedQuery = searchQuery.toLowerCase().trim();
  const normalizedUserIngredients = userIngredients.map(i => i.toLowerCase().trim());

  // Si rien n'est saisi et aucun ingrédient, on ne retourne rien
  if (userIngredients.length === 0 && !normalizedQuery) return [];

  let filtered = RECIPES_DB.filter(recipe => {
    // Filtre par titre si une recherche est active
    if (normalizedQuery && !recipe.title.toLowerCase().includes(normalizedQuery)) {
      return false;
    }

    // Filtres de régime/budget
    if (filters.vegetarian && !recipe.isVegetarian) return false;
    if (filters.glutenFree && !recipe.isGlutenFree) return false;
    if (filters.quick && !recipe.isQuick) return false;
    if (filters.budget && !recipe.isBudget) return false;
    
    return true;
  });

  // Calculer la pertinence
  const results = filtered.map(recipe => {
    const recipeIngredients = recipe.ingredients.map(i => i.toLowerCase());
    
    // Match des ingrédients
    const matched = recipeIngredients.filter(ri => 
      normalizedUserIngredients.some(ui => ri.includes(ui) || ui.includes(ri))
    );

    // Ingrédients manquants
    const missing = recipe.ingredients.filter(ri => 
      !normalizedUserIngredients.some(ui => ri.toLowerCase().includes(ui.toLowerCase()) || ui.toLowerCase().includes(ri.toLowerCase()))
    );

    return {
      ...recipe,
      missingIngredients: missing,
      matchCount: matched.length
    };
  });

  // Tri : Priorité aux titres si recherche textuelle, sinon par match d'ingrédients
  return results
    .sort((a, b) => {
      // Si on cherche par texte, on garde l'ordre alphabétique ou pertinence titre
      if (normalizedQuery) {
        return a.title.localeCompare(b.title);
      }
      // Sinon tri classique par ingrédients
      if (b.matchCount !== a.matchCount) {
        return b.matchCount - a.matchCount;
      }
      return a.missingIngredients.length - b.missingIngredients.length;
    })
    .map(({ matchCount, ...recipe }) => recipe as Recipe);
};
