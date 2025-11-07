
import React, { useState } from 'react';

interface IngredientInputProps {
  ingredients: string[];
  setIngredients: React.Dispatch<React.SetStateAction<string[]>>;
}

const IngredientInput: React.FC<IngredientInputProps> = ({ ingredients, setIngredients }) => {
  const [currentIngredient, setCurrentIngredient] = useState('');

  const handleAddIngredient = () => {
    const trimmedIngredient = currentIngredient.trim();
    if (trimmedIngredient && !ingredients.some(ing => ing.toLowerCase() === trimmedIngredient.toLowerCase())) {
      setIngredients([...ingredients, trimmedIngredient]);
      setCurrentIngredient('');
    }
  };

  const handleRemoveIngredient = (ingredientToRemove: string) => {
    setIngredients(ingredients.filter(ingredient => ingredient !== ingredientToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddIngredient();
    }
  };

  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg w-full">
      <h2 className="text-2xl font-semibold text-slate-100 mb-4">Your Ingredients</h2>
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          type="text"
          value={currentIngredient}
          onChange={(e) => setCurrentIngredient(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g., Chicken breast, tomatoes, cheese"
          className="flex-grow bg-slate-700 text-slate-200 border border-slate-600 rounded-md px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none transition"
        />
        <button
          onClick={handleAddIngredient}
          className="bg-emerald-600 text-white font-bold py-2 px-6 rounded-md hover:bg-emerald-500 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-800"
        >
          Add
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {ingredients.map((ingredient, index) => (
          <div
            key={index}
            className="flex items-center bg-slate-700 text-slate-200 rounded-full px-4 py-1 text-sm"
          >
            <span>{ingredient}</span>
            <button
              onClick={() => handleRemoveIngredient(ingredient)}
              className="ml-2 text-slate-400 hover:text-red-400 transition-colors"
              aria-label={`Remove ${ingredient}`}
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IngredientInput;
