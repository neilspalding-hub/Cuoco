import React, { useState } from 'react';
import { Heart, X, Info, RotateCcw } from 'lucide-react';
import { useRecipeStore } from '../../store/recipeStore';
import { useAuthStore } from '../../store/authStore';
import SwipeDeck from '../../components/SwipeDeck';
import RecipeDetailModal from '../../components/RecipeDetailModal';
import { Recipe } from '../../types/recipe';

export default function DiscoverPage() {
  const { getFilteredDeck, swipeLeft, swipeRight, cookbook, resetDeck } = useRecipeStore();
  const { user } = useAuthStore();
  const [detailRecipe, setDetailRecipe] = useState<Recipe | null>(null);
  const [lastAction, setLastAction] = useState<string | null>(null);

  const deck = getFilteredDeck();

  const handleSwipeRight = (recipe: Recipe) => {
    swipeRight(recipe);
    setLastAction('saved');
    setTimeout(() => setLastAction(null), 1500);
  };

  const handleSwipeLeft = (recipe: Recipe) => {
    swipeLeft(recipe);
    setLastAction('skipped');
    setTimeout(() => setLastAction(null), 1500);
  };

  const topRecipe = deck[0];

  return (
    <div className="h-full flex flex-col" style={{ background: '#FDF8F3' }}>
      {/* Header */}
      <div className="px-5 pt-5 pb-3 flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="font-serif text-2xl font-bold" style={{ color: '#2D1B0E' }}>
            Discover
          </h1>
          <p className="text-xs mt-0.5" style={{ color: '#B0A090' }}>
            {user?.displayName ? `Hey ${user.displayName.split(' ')[0]} 👋` : 'Swipe to explore recipes'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {lastAction && (
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full transition-all"
              style={{
                background: lastAction === 'saved' ? '#4CAF6E20' : '#E8544420',
                color: lastAction === 'saved' ? '#4CAF6E' : '#E85444',
              }}
            >
              {lastAction === 'saved' ? '❤️ Saved!' : '👋 Skipped'}
            </span>
          )}
          <button
            onClick={resetDeck}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-95"
            style={{ background: '#F5EFE8' }}
            title="Reset deck"
          >
            <RotateCcw size={16} style={{ color: '#7A6855' }} />
          </button>
        </div>
      </div>

      {/* Card deck area */}
      <div className="flex-1 relative mx-4 mb-4">
        <SwipeDeck
          recipes={deck}
          onSwipeLeft={handleSwipeLeft}
          onSwipeRight={handleSwipeRight}
          onInfo={setDetailRecipe}
        />
      </div>

      {/* Action buttons */}
      {topRecipe && (
        <div className="flex items-center justify-center gap-6 pb-5 flex-shrink-0">
          <button
            onClick={() => handleSwipeLeft(topRecipe)}
            className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all active:scale-90"
            style={{ background: '#FFFFFF', border: '2px solid #E85444' }}
          >
            <X size={24} style={{ color: '#E85444' }} />
          </button>

          <button
            onClick={() => setDetailRecipe(topRecipe)}
            className="w-11 h-11 rounded-full shadow flex items-center justify-center transition-all active:scale-90"
            style={{ background: '#F5EFE8', border: '1.5px solid #E8DDD0' }}
          >
            <Info size={18} style={{ color: '#7A6855' }} />
          </button>

          <button
            onClick={() => handleSwipeRight(topRecipe)}
            className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all active:scale-90"
            style={{ background: '#FFFFFF', border: '2px solid #4CAF6E' }}
          >
            <Heart size={24} style={{ color: '#4CAF6E' }} />
          </button>
        </div>
      )}

      {/* Detail modal */}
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
