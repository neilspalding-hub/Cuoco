import React, { useState } from 'react';
import { Star, Clock, Flame, ChevronRight } from 'lucide-react';
import { useRecipeStore } from '../../store/recipeStore';
import RecipeDetailModal from '../../components/RecipeDetailModal';
import { Recipe } from '../../types/recipe';
import { mockRecipes } from '../../data/mockRecipes';

const ALL_CUISINES = ['All', 'Mediterranean', 'Italian', 'Greek', 'Lebanese', 'Middle Eastern', 'Moroccan', 'Asian-Fusion'];

const sorted = [...mockRecipes].sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount);

export default function PopularPage() {
  const { cookbook, swipeRight } = useRecipeStore();
  const [cuisine, setCuisine] = useState('All');
  const [detailRecipe, setDetailRecipe] = useState<Recipe | null>(null);

  const filtered = cuisine === 'All' ? sorted : sorted.filter((r) => r.cuisine === cuisine);

  return (
    <div className="h-full flex flex-col" style={{ background: '#FDF8F3' }}>
      {/* Header */}
      <div className="px-5 pt-5 pb-3 flex-shrink-0">
        <h1 className="font-serif text-2xl font-bold" style={{ color: '#2D1B0E' }}>Popular</h1>
        <p className="text-xs mt-0.5" style={{ color: '#B0A090' }}>Top-rated recipes</p>
      </div>

      {/* Cuisine filter chips */}
      <div className="flex gap-2 px-4 pb-3 overflow-x-auto flex-shrink-0 scrollbar-hide">
        {ALL_CUISINES.map((c) => (
          <button
            key={c}
            onClick={() => setCuisine(c)}
            className="flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-all"
            style={{
              background: cuisine === c ? '#C4622D' : '#F5EFE8',
              color: cuisine === c ? '#FFFFFF' : '#7A6855',
              border: cuisine === c ? 'none' : '1.5px solid #E8DDD0',
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Recipe list */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3">
        {filtered.map((recipe, idx) => {
          const saved = cookbook.some((r) => r.id === recipe.id);
          return (
            <div
              key={recipe.id}
              className="flex items-center gap-3 rounded-2xl p-3 cursor-pointer active:scale-98 transition-transform"
              style={{ background: '#FFFFFF', border: '1px solid #F0EAE0' }}
              onClick={() => setDetailRecipe(recipe)}
            >
              {/* Rank */}
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                style={{
                  background: idx === 0 ? '#FFD700' : idx === 1 ? '#C0C0C0' : idx === 2 ? '#CD7F32' : '#F5EFE8',
                  color: idx < 3 ? '#FFFFFF' : '#7A6855',
                }}
              >
                {idx + 1}
              </span>

              {/* Thumbnail */}
              <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-serif font-bold text-sm leading-tight truncate" style={{ color: '#2D1B0E' }}>
                  {recipe.title}
                </p>
                <p className="text-xs mt-0.5" style={{ color: '#B0A090' }}>{recipe.cuisine}</p>
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex items-center gap-0.5">
                    <Star size={11} className="fill-amber-400 text-amber-400" />
                    <span className="text-xs font-semibold" style={{ color: '#7A6855' }}>{recipe.rating}</span>
                    <span className="text-xs" style={{ color: '#B0A090' }}>({recipe.ratingCount.toLocaleString()})</span>
                  </div>
                  <div className="flex items-center gap-0.5">
                    <Clock size={11} style={{ color: '#B0A090' }} />
                    <span className="text-xs" style={{ color: '#B0A090' }}>{recipe.prepTime + recipe.cookTime}m</span>
                  </div>
                </div>
              </div>

              {/* Save button */}
              <button
                onClick={(e) => { e.stopPropagation(); if (!saved) swipeRight(recipe); }}
                className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all active:scale-90"
                style={{ background: saved ? '#4CAF6E15' : '#F5EFE8' }}
              >
                <Flame size={15} style={{ color: saved ? '#4CAF6E' : '#B0A090' }} />
              </button>

              <ChevronRight size={16} style={{ color: '#E8DDD0' }} />
            </div>
          );
        })}
      </div>

      {detailRecipe && (
        <RecipeDetailModal
          recipe={detailRecipe}
          onClose={() => setDetailRecipe(null)}
          isSaved={cookbook.some((r) => r.id === detailRecipe.id)}
        />
      )}
    </div>
  );
}
