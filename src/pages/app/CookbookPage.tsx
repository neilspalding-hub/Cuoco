import React, { useState } from 'react';
import { BookOpen, Trash2, Clock, Star } from 'lucide-react';
import { useRecipeStore } from '../../store/recipeStore';
import RecipeDetailModal from '../../components/RecipeDetailModal';
import { Recipe } from '../../types/recipe';

export default function CookbookPage() {
  const { cookbook, removeFromCookbook } = useRecipeStore();
  const [detailRecipe, setDetailRecipe] = useState<Recipe | null>(null);

  return (
    <div className="h-full flex flex-col" style={{ background: '#FDF8F3' }}>
      {/* Header */}
      <div className="px-5 pt-5 pb-4 flex-shrink-0 border-b" style={{ borderColor: '#F0EAE0' }}>
        <h1 className="font-serif text-2xl font-bold" style={{ color: '#2D1B0E' }}>Cookbook</h1>
        <p className="text-xs mt-0.5" style={{ color: '#B0A090' }}>
          {cookbook.length} saved {cookbook.length === 1 ? 'recipe' : 'recipes'}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {cookbook.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-4 px-8 text-center">
            <BookOpen size={56} style={{ color: '#E8DDD0' }} />
            <p className="font-serif text-xl font-bold" style={{ color: '#2D1B0E' }}>Your cookbook is empty</p>
            <p className="text-sm" style={{ color: '#B0A090' }}>
              Swipe right on recipes in the Discover tab to save them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 p-4">
            {cookbook.map((recipe) => (
              <div
                key={recipe.id}
                className="relative rounded-2xl overflow-hidden cursor-pointer active:scale-95 transition-transform"
                style={{ aspectRatio: '3/4', background: '#E8DDD0' }}
                onClick={() => setDetailRecipe(recipe)}
              >
                <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Remove button */}
                <button
                  onClick={(e) => { e.stopPropagation(); removeFromCookbook(recipe.id); }}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center"
                >
                  <Trash2 size={13} className="text-white" />
                </button>

                <div className="absolute bottom-0 left-0 right-0 p-2.5">
                  <p className="text-white text-xs font-bold line-clamp-2 leading-tight font-serif">{recipe.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-0.5">
                      <Clock size={10} className="text-white/70" />
                      <span className="text-white/70 text-xs">{recipe.prepTime + recipe.cookTime}m</span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      <Star size={10} className="text-amber-400 fill-amber-400" />
                      <span className="text-white/70 text-xs">{recipe.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {detailRecipe && (
        <RecipeDetailModal
          recipe={detailRecipe}
          onClose={() => setDetailRecipe(null)}
          isSaved
        />
      )}
    </div>
  );
}
