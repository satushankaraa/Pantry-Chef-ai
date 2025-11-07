
import React from 'react';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
}

const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  return (
    <div className="bg-slate-800 rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-[1.02] hover:shadow-cyan-500/20">
      <div className="p-6">
        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500 mb-2">
          {recipe.recipeName}
        </h3>
        <p className="text-slate-400 mb-4">{recipe.description}</p>
        
        <div className="flex flex-wrap gap-4 text-slate-300 mb-6 border-t border-b border-slate-700 py-3">
            <div className="flex items-center gap-2">
                <ClockIcon className="w-5 h-5 text-emerald-400" />
                <span>Prep: {recipe.prepTime}</span>
            </div>
            <div className="flex items-center gap-2">
                <ClockIcon className="w-5 h-5 text-cyan-400" />
                <span>Cook: {recipe.cookTime}</span>
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
            <div>
                <h4 className="text-xl font-semibold text-slate-100 mb-3">Ingredients</h4>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                    {recipe.ingredients.map((ingredient, index) => (
                        <li key={index}>{ingredient}</li>
                    ))}
                </ul>
            </div>
            <div>
                <h4 className="text-xl font-semibold text-slate-100 mb-3">Instructions</h4>
                <ol className="list-decimal list-inside space-y-2 text-slate-300">
                    {recipe.instructions.map((instruction, index) => (
                        <li key={index}>{instruction}</li>
                    ))}
                </ol>
            </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
