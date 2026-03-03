import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Users, Flame, Star, BookOpen, ExternalLink, ChefHat } from 'lucide-react';
import { Recipe } from '../types/recipe';
import { useRecipeStore } from '../store/recipeStore';

interface Props {
  recipe: Recipe;
  onClose: () => void;
  isSaved?: boolean;
}

export default function RecipeDetailModal({ recipe, onClose, isSaved }: Props) {
  const [tab, setTab] = useState<'ingredients' | 'method'>('ingredients');
  const { swipeRight, removeFromCookbook, cookbook } = useRecipeStore();
  const saved = isSaved ?? cookbook.some((r) => r.id === recipe.id);

  const handleSaveToggle = () => {
    if (saved) {
      removeFromCookbook(recipe.id);
    } else {
      swipeRight(recipe);
    }
  };

  const difficultyColor =
    recipe.difficulty === 'Easy' ? 'text-green-600 bg-green-50' :
    recipe.difficulty === 'Medium' ? 'text-amber-600 bg-amber-50' :
    'text-red-600 bg-red-50';

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-end justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/50"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* Sheet */}
        <motion.div
          className="relative w-full max-w-[430px] bg-white rounded-t-3xl overflow-hidden flex flex-col"
          style={{ maxHeight: '92vh' }}
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        >
          {/* Hero image */}
          <div className="relative h-52 flex-shrink-0">
            <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 bg-black/40 rounded-full flex items-center justify-center text-white backdrop-blur-sm"
            >
              <X size={18} />
            </button>

            {/* Save button */}
            <button
              onClick={handleSaveToggle}
              className={`absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold backdrop-blur-sm transition-all ${
                saved ? 'bg-primary text-white' : 'bg-white/20 text-white border border-white/40'
              }`}
            >
              <BookOpen size={14} />
              {saved ? 'Saved' : 'Save'}
            </button>

            {/* Title overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">{recipe.cuisine}</span>
              <h2 className="text-white font-serif text-2xl font-bold leading-tight mt-0.5">{recipe.title}</h2>
            </div>
          </div>

          {/* Stats bar */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 bg-surface-secondary">
            <div className="flex items-center gap-1 text-text-secondary text-sm">
              <Clock size={14} className="text-primary" />
              <span>{recipe.prepTime + recipe.cookTime}m</span>
            </div>
            <div className="flex items-center gap-1 text-text-secondary text-sm">
              <Users size={14} className="text-primary" />
              <span>Serves {recipe.servings}</span>
            </div>
            <div className="flex items-center gap-1 text-text-secondary text-sm">
              <Flame size={14} className="text-primary" />
              <span>{recipe.calories} kcal</span>
            </div>
            <div className="flex items-center gap-1 text-text-secondary text-sm">
              <Star size={14} className="text-amber-400 fill-amber-400" />
              <span>{recipe.rating}</span>
            </div>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${difficultyColor}`}>
              {recipe.difficulty}
            </span>
          </div>

          {/* Description */}
          <div className="px-5 pt-4 pb-2">
            <p className="text-text-secondary text-sm leading-relaxed">{recipe.description}</p>
          </div>

          {/* Tabs */}
          <div className="flex px-5 gap-4 border-b border-gray-100 mt-2">
            {(['ingredients', 'method'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`pb-2.5 text-sm font-semibold capitalize transition-colors border-b-2 ${
                  tab === t ? 'border-primary text-primary' : 'border-transparent text-text-muted'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="overflow-y-auto flex-1 px-5 py-4">
            {tab === 'ingredients' ? (
              <ul className="space-y-2.5">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span className="text-text-primary text-sm">
                      {ing.amount && <span className="font-semibold text-primary">{ing.amount} {ing.unit} </span>}
                      {ing.item}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <ol className="space-y-4">
                {recipe.method.map((step) => (
                  <li key={step.step} className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {step.step}
                    </span>
                    <p className="text-text-secondary text-sm leading-relaxed">{step.instruction}</p>
                  </li>
                ))}
              </ol>
            )}

            {/* Source link */}
            <a
              href={recipe.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 mb-2 flex items-center gap-2 text-xs text-text-muted hover:text-primary transition-colors"
            >
              <ChefHat size={12} />
              Recipe from {recipe.sourceName}
              <ExternalLink size={11} />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
