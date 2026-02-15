
import React from 'react';
import { Recipe } from '../types';
import { X, Clock, ChefHat, AlertCircle, Lightbulb, ChefHat as ChefIcon, Utensils } from 'lucide-react';

interface RecipeDetailProps {
  recipe: Recipe;
  onClose: () => void;
}

const RecipeDetail: React.FC<RecipeDetailProps> = ({ recipe, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white rounded-t-[32px] sm:rounded-[40px] w-full max-w-4xl h-[95vh] sm:h-auto sm:max-h-[90vh] overflow-hidden shadow-2xl relative flex flex-col animate-in slide-in-from-bottom sm:zoom-in-95 duration-300">
        
        {/* Mobile Handle Bar */}
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto my-3 sm:hidden shrink-0" />

        {/* Header bar */}
        <div className="flex justify-between items-center px-6 sm:px-10 py-4 sm:py-6 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3">
             <div className="bg-emerald-100 text-emerald-600 p-2 rounded-xl">
                <ChefIcon className="w-5 h-5" />
             </div>
             <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-emerald-600">Recette Intégrale</span>
          </div>
          <button onClick={onClose} className="p-2 sm:p-3 bg-slate-100 rounded-full sm:rounded-2xl transition-all">
            <X className="w-5 h-5 sm:w-6 h-6 text-slate-500" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-12 custom-scrollbar">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mb-6 leading-tight tracking-tight">{recipe.title}</h2>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-2 sm:gap-6 mb-10 border-y border-slate-50 py-6">
              <div className="text-center">
                <Clock className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
                <p className="text-[9px] font-bold text-slate-400 uppercase">Temps</p>
                <p className="font-black text-sm sm:text-lg text-slate-800">{recipe.prepTime}</p>
              </div>
              <div className="text-center">
                <ChefHat className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
                <p className="text-[9px] font-bold text-slate-400 uppercase">Niveau</p>
                <p className="font-black text-sm sm:text-lg text-slate-800">{recipe.difficulty}</p>
              </div>
              <div className="text-center">
                <Utensils className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
                <p className="text-[9px] font-bold text-slate-400 uppercase">Style</p>
                <p className="font-black text-sm sm:text-lg text-slate-800">{recipe.isVegetarian ? 'Végé' : 'Mixte'}</p>
              </div>
            </div>

            <div className="space-y-12">
              {/* Ingredients */}
              <section>
                <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
                  <span className="w-1.5 h-6 bg-emerald-500 rounded-full" />
                  Liste des Ingrédients
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {recipe.ingredients.map((ing, idx) => (
                    <li key={idx} className="bg-slate-50 p-4 rounded-2xl text-slate-700 font-bold text-sm sm:text-base flex items-center gap-3 border border-slate-100">
                      <div className="w-2 h-2 rounded-full bg-emerald-400" />
                      {ing}
                    </li>
                  ))}
                </ul>
                {recipe.missingIngredients.length > 0 && (
                  <div className="mt-6 p-5 bg-amber-50 rounded-2xl border border-amber-100">
                    <h4 className="text-amber-800 font-black mb-3 flex items-center gap-2 text-[10px] uppercase">
                      <AlertCircle className="w-4 h-4" /> Manquant
                    </h4>
                    <ul className="space-y-1">
                      {recipe.missingIngredients.map((ing, idx) => (
                        <li key={idx} className="text-amber-700 text-xs font-bold">• {ing}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              {/* Instructions */}
              <section>
                <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                   <span className="w-1.5 h-6 bg-slate-900 rounded-full" />
                   Préparation pas à pas
                </h3>
                <div className="space-y-8">
                  {recipe.instructions.map((step, idx) => (
                    <div key={idx} className="relative pl-12">
                      <span className="absolute left-0 top-0 w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-sm">
                        {idx + 1}
                      </span>
                      <p className="text-slate-700 leading-relaxed font-medium text-base sm:text-lg">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Chef Tips */}
              {recipe.tips && (
                <section className="p-6 sm:p-10 bg-emerald-50 rounded-[32px] sm:rounded-[40px] border border-emerald-100">
                  <div className="flex items-center gap-3 mb-4">
                    <Lightbulb className="w-6 h-6 text-yellow-500" />
                    <h4 className="font-black text-emerald-800 text-[10px] uppercase tracking-widest">Le Conseil du Chef</h4>
                  </div>
                  <p className="text-emerald-900 text-lg sm:text-xl font-medium leading-relaxed italic">
                    "{recipe.tips}"
                  </p>
                </section>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Action Button Mobile only */}
        <div className="p-4 sm:hidden border-t border-slate-100">
          <button onClick={onClose} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-sm">
            TERMINÉ
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
