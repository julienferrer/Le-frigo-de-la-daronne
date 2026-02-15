
import React from 'react';
import { Recipe } from '../types';
import { Clock, ChefHat, AlertTriangle, CheckCircle2, Heart } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  onSelect: (recipe: Recipe) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onSelect, isFavorite, onToggleFavorite }) => {
  return (
    <div 
      className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer group"
      onClick={() => onSelect(recipe)}
    >
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-slate-800 leading-tight group-hover:text-emerald-600 transition-colors">
            {recipe.title}
          </h3>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(recipe.id);
            }}
            className="p-2 rounded-full hover:bg-slate-50 transition-colors"
          >
            <Heart 
              className={`w-6 h-6 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-slate-300'}`} 
            />
          </button>
        </div>

        <div className="flex flex-wrap gap-3 mb-4 text-sm text-slate-500">
          <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md">
            <Clock className="w-4 h-4" />
            <span>{recipe.prepTime}</span>
          </div>
          <div className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md">
            <ChefHat className="w-4 h-4" />
            <span>{recipe.difficulty}</span>
          </div>
        </div>

        <div className="space-y-2">
          {recipe.missingIngredients.length > 0 ? (
            <div className="flex items-center gap-2 text-amber-600 text-sm font-medium">
              <AlertTriangle className="w-4 h-4" />
              <span>{recipe.missingIngredients.length} manquants</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
              <CheckCircle2 className="w-4 h-4" />
              <span>Ingrédients complets !</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex gap-2">
        {recipe.isVegetarian && <span className="text-[10px] uppercase tracking-wider font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded">Végé</span>}
        {recipe.isGlutenFree && <span className="text-[10px] uppercase tracking-wider font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded">Sans Gluten</span>}
        {recipe.isQuick && <span className="text-[10px] uppercase tracking-wider font-bold bg-orange-100 text-orange-700 px-2 py-0.5 rounded">Rapide</span>}
      </div>
    </div>
  );
};

export default RecipeCard;
