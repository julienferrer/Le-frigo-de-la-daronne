
import React, { useState, useEffect } from 'react';
import { Search, Plus, X, UtensilsCrossed, Sparkles, Leaf, Zap, PiggyBank, Trash2, Heart, ArrowRight, ShoppingBasket, Soup, Flame, CookingPot } from 'lucide-react';
import { Recipe, SearchFilters } from './types';
import { searchRecipesLocal } from './services/recipeService';
import RecipeCard from './components/RecipeCard';
import RecipeDetail from './components/RecipeDetail';

const COMMON_INGREDIENTS = [
  { category: 'Légumes & Frais', items: ['Tomates', 'Courgettes', 'Pommes de terre', 'Carottes', 'Oignon', 'Ail', 'Poivrons', 'Champignons', 'Brocoli', 'Épinards', 'Aubergines', 'Poireaux', 'Citron'] },
  { category: 'Protéines', items: ['Oeufs', 'Poulet', 'Steak haché', 'Thon', 'Saumon', 'Jambon', 'Pancetta', 'Tofu', 'Crevettes', 'Lardons'] },
  { category: 'Féculents', items: ['Pâtes', 'Riz', 'Pain', 'Lentilles', 'Quinoa', 'Couscous', 'Pois chiches', 'Farine'] },
  { category: 'Laitage & Fromages', items: ['Fromage râpé', 'Crème fraîche', 'Beurre', 'Mozzarella', 'Parmesan', 'Lait', 'Yaourt', 'Feta', 'Mascarpone'] },
  { category: 'Condiments', items: ['Sauce soja', 'Huile d\'olive', 'Vinaigre', 'Moutarde', 'Miel', 'Tomate concentrée', 'Lait de coco', 'Bouillon'] },
  { category: 'Herbes & Épices', items: ['Basilic', 'Persil', 'Ciboulette', 'Curry', 'Paprika', 'Thym', 'Coriandre', 'Cumin', 'Piment', 'Gingembre'] },
];

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [recipeSearchQuery, setRecipeSearchQuery] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('cuisine-malin-favorites');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [filters, setFilters] = useState<SearchFilters>({
    vegetarian: false,
    glutenFree: false,
    quick: false,
    budget: false,
    fridgeMode: false
  });

  const [view, setView] = useState<'search' | 'favorites'>('search');

  useEffect(() => {
    localStorage.setItem('cuisine-malin-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addIngredient = (name: string) => {
    const trimmed = name.trim();
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients([...ingredients, trimmed]);
      setInputValue('');
    }
  };

  const removeIngredient = (ing: string) => {
    setIngredients(ingredients.filter(i => i !== ing));
  };

  const handleSearch = () => {
    if (ingredients.length === 0 && !recipeSearchQuery) return;
    setIsLoading(true);
    setTimeout(() => {
      const results = searchRecipesLocal(ingredients, filters, recipeSearchQuery);
      setRecipes(results);
      setIsLoading(false);
      if (results.length > 0) {
        const resultsSection = document.getElementById('results-section');
        resultsSection?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 600);
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const toggleFilter = (key: keyof SearchFilters) => {
    setFilters(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const favoriteRecipes = recipes.filter(r => favorites.includes(r.id));

  return (
    <div className="min-h-screen bg-slate-50 pb-10">
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-emerald-600 p-2 rounded-xl shadow-lg shadow-emerald-100">
              <UtensilsCrossed className="text-white w-5 h-5 sm:w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black text-slate-800 leading-none">Le frigo de la daronne</h1>
              <p className="text-[9px] text-emerald-600 font-bold uppercase tracking-widest mt-0.5">Les recettes qui sauvent les restes</p>
            </div>
          </div>
          <div className="flex gap-1 sm:gap-2">
            <button 
              onClick={() => setView('search')}
              className={`p-2 sm:px-4 sm:py-2.5 rounded-xl font-bold transition-all ${view === 'search' ? 'bg-emerald-50 text-emerald-600' : 'text-slate-400 hover:bg-slate-50'}`}
            >
              <Search className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setView('favorites')}
              className={`p-2 sm:px-4 sm:py-2.5 rounded-xl font-bold transition-all ${view === 'favorites' ? 'bg-rose-50 text-rose-600' : 'text-slate-400 hover:bg-slate-50'}`}
            >
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
        {view === 'search' ? (
          <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 sm:gap-8">
            {/* Left Column: Menu de sélection */}
            <div className="lg:col-span-4 space-y-4 lg:space-y-6">
              <div className="bg-white rounded-[24px] sm:rounded-[32px] p-5 sm:p-6 shadow-sm border border-slate-100">
                <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <ShoppingBasket className="w-5 h-5 text-emerald-500" />
                  Ingrédients suggérés
                </h2>
                
                <div className="space-y-6 overflow-y-auto max-h-[35vh] lg:max-h-[65vh] pr-2 custom-scrollbar">
                  {COMMON_INGREDIENTS.map((cat) => (
                    <div key={cat.category} className="group">
                      <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                        {cat.category}
                      </h3>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {cat.items.map(item => (
                          <button
                            key={item}
                            onClick={() => addIngredient(item)}
                            disabled={ingredients.includes(item)}
                            className={`text-[11px] sm:text-xs px-3 py-1.5 sm:py-2 rounded-xl border-2 transition-all font-bold ${
                              ingredients.includes(item)
                              ? 'bg-slate-50 text-slate-200 border-slate-100 cursor-not-allowed'
                              : 'bg-white text-slate-600 border-slate-100 hover:border-emerald-200 hover:bg-emerald-50'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Panier et Recherche */}
            <div className="lg:col-span-8 space-y-6">
              <section className="bg-white rounded-[24px] sm:rounded-[40px] p-6 sm:p-8 shadow-sm border border-slate-100">
                
                {/* Unified Search Section */}
                <div className="space-y-6 mb-8">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-800 flex items-center gap-2 sm:gap-3 mb-4">
                      <Search className="w-6 h-6 text-emerald-500" />
                      Trouver une recette
                    </h2>
                    <div className="relative">
                      <input 
                        type="text"
                        value={recipeSearchQuery}
                        onChange={(e) => setRecipeSearchQuery(e.target.value)}
                        placeholder="Rechercher par nom (ex: Omelette...)"
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-emerald-500 focus:bg-white transition-all text-slate-700 outline-none font-bold"
                      />
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                    </div>
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-3">
                      <CookingPot className="w-5 h-5 text-emerald-500" />
                      Mes Ingrédients
                    </h2>
                    <form onSubmit={(e) => { e.preventDefault(); addIngredient(inputValue); }} className="relative">
                      <input 
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Ajouter un ingrédient..."
                        className="w-full pl-5 pr-14 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 transition-all text-slate-700 outline-none"
                      />
                      <button type="submit" className="absolute right-2 top-2 bottom-2 bg-emerald-500 text-white px-3 rounded-xl">
                        <Plus className="w-5 h-5" />
                      </button>
                    </form>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-8 min-h-[60px] p-4 bg-slate-50/50 rounded-[20px] border border-dashed border-slate-200">
                  {ingredients.map((ing) => (
                    <span key={ing} className="flex items-center gap-2 pl-3 pr-1.5 py-1.5 bg-white text-emerald-800 rounded-lg text-xs font-black shadow-sm border border-emerald-50 animate-in zoom-in duration-200">
                      {ing}
                      <button onClick={() => removeIngredient(ing)} className="p-1 rounded text-slate-300 hover:text-rose-500">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                  {ingredients.length === 0 && (
                    <p className="text-slate-400 text-[11px] font-bold m-auto">Ajoutez des ingrédients pour filtrer</p>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3">
                  <FilterButton active={filters.vegetarian} onClick={() => toggleFilter('vegetarian')} icon={<Leaf className="w-4 h-4" />} label="Végé" />
                  <FilterButton active={filters.glutenFree} onClick={() => toggleFilter('glutenFree')} icon={<Sparkles className="w-4 h-4" />} label="No Gluten" />
                  <FilterButton active={filters.quick} onClick={() => toggleFilter('quick')} icon={<Zap className="w-4 h-4" />} label="Rapide" />
                  <FilterButton active={filters.budget} onClick={() => toggleFilter('budget')} icon={<PiggyBank className="w-4 h-4" />} label="Budget" />
                  <FilterButton active={filters.fridgeMode} onClick={() => toggleFilter('fridgeMode')} icon={<Trash2 className="w-4 h-4" />} label="Anti-gaspi" variant="warning" />
                </div>

                <button 
                  onClick={handleSearch}
                  disabled={ingredients.length === 0 && !recipeSearchQuery || isLoading}
                  className="w-full mt-8 bg-slate-900 hover:bg-black text-white font-black py-4 rounded-[24px] flex items-center justify-center gap-3 transition-all transform active:scale-95 shadow-xl disabled:opacity-30"
                >
                  {isLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <Flame className="w-5 h-5 text-orange-400" />
                      DÉCOUVRIR LE MENU
                    </>
                  )}
                </button>
              </section>
            </div>
          </div>
        ) : (
          <div className="space-y-8 px-1">
            <h2 className="text-3xl font-black text-slate-800 flex items-center gap-4">
              <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
              Favoris
            </h2>
            {favoriteRecipes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteRecipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} onSelect={setSelectedRecipe} isFavorite={true} onToggleFavorite={toggleFavorite} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-[32px] border-2 border-dashed border-slate-100">
                <p className="text-slate-400 font-bold mb-6">Votre carnet est vide !</p>
                <button onClick={() => setView('search')} className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold">Chercher des idées</button>
              </div>
            )}
          </div>
        )}

        {recipes.length > 0 && view === 'search' && (
          <section id="results-section" className="mt-12 space-y-6">
            <div className="flex items-end justify-between px-1">
              <div>
                <h2 className="text-2xl font-black text-slate-800">Résultats</h2>
                <p className="text-slate-400 text-sm font-bold">{recipes.length} recettes trouvées</p>
              </div>
              <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                {recipeSearchQuery ? 'Filtré par nom' : 'Filtré par ingrédients'}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} onSelect={setSelectedRecipe} isFavorite={favorites.includes(recipe.id)} onToggleFavorite={toggleFavorite} />
              ))}
            </div>
          </section>
        )}
      </main>

      {selectedRecipe && <RecipeDetail recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />}
    </div>
  );
};

interface FilterButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  variant?: 'default' | 'warning';
}

const FilterButton: React.FC<FilterButtonProps> = ({ active, onClick, icon, label, variant = 'default' }) => {
  const activeClass = variant === 'warning' ? 'bg-amber-100 text-amber-700 border-amber-300' : 'bg-emerald-600 text-white border-emerald-600';
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-1 py-3 rounded-xl text-[8px] sm:text-[9px] font-black uppercase tracking-wider transition-all border ${
        active ? activeClass : 'bg-white text-slate-400 border-slate-100'
      }`}
    >
      {icon}
      {label}
    </button>
  );
};

export default App;
