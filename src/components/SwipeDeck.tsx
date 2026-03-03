import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { Heart, X, Info, Clock, Star, Flame } from 'lucide-react';
import { Recipe } from '../types/recipe';

interface SwipeCardProps {
  recipe: Recipe;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onInfo: () => void;
  isTop: boolean;
  index: number;
}

function SwipeCard({ recipe, onSwipeLeft, onSwipeRight, onInfo, isTop, index }: SwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-18, 18]);
  const opacity = useTransform(x, [-250, -100, 0, 100, 250], [0, 1, 1, 1, 0]);

  const saveOpacity = useTransform(x, [20, 100], [0, 1]);
  const binOpacity = useTransform(x, [-100, -20], [1, 0]);

  const handleDragEnd = (_: unknown, info: { offset: { x: number } }) => {
    if (info.offset.x > 100) {
      onSwipeRight();
    } else if (info.offset.x < -100) {
      onSwipeLeft();
    }
  };

  if (!isTop) {
    return (
      <div
        className="absolute inset-0 rounded-3xl overflow-hidden"
        style={{
          transform: `scale(${1 - index * 0.04}) translateY(${index * 12}px)`,
          zIndex: 10 - index,
        }}
      >
        <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      </div>
    );
  }

  return (
    <motion.div
      className="absolute inset-0 rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing no-select"
      style={{ x, rotate, opacity, zIndex: 20 }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.02 }}
    >
      {/* Card image */}
      <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />

      {/* SAVE label */}
      <motion.div
        className="absolute top-8 left-6 bg-swipe-save/90 text-white font-bold text-xl px-4 py-1.5 rounded-xl border-2 border-white/60 rotate-[-12deg]"
        style={{ opacity: saveOpacity }}
      >
        SAVE ❤️
      </motion.div>

      {/* BIN label */}
      <motion.div
        className="absolute top-8 right-6 bg-swipe-bin/90 text-white font-bold text-xl px-4 py-1.5 rounded-xl border-2 border-white/60 rotate-[12deg]"
        style={{ opacity: binOpacity }}
      >
        SKIP 👋
      </motion.div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 pointer-events-none">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-semibold text-white/70 bg-white/20 px-2 py-0.5 rounded-full">{recipe.cuisine}</span>
          <span className="text-xs font-semibold text-white/70 bg-white/20 px-2 py-0.5 rounded-full">{recipe.difficulty}</span>
        </div>
        <h2 className="text-white font-serif text-2xl font-bold leading-tight mb-2">{recipe.title}</h2>
        <p className="text-white/80 text-sm leading-snug line-clamp-2 mb-3">{recipe.description}</p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-white/80 text-sm">
            <Clock size={13} />
            <span>{recipe.prepTime + recipe.cookTime}m</span>
          </div>
          <div className="flex items-center gap-1 text-white/80 text-sm">
            <Flame size={13} />
            <span>{recipe.calories} kcal</span>
          </div>
          <div className="flex items-center gap-1 text-white/80 text-sm">
            <Star size={13} className="fill-amber-400 text-amber-400" />
            <span>{recipe.rating}</span>
          </div>
        </div>
      </div>

      {/* Info button */}
      <button
        className="absolute bottom-5 right-5 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white border border-white/30 pointer-events-auto"
        onClick={(e) => { e.stopPropagation(); onInfo(); }}
      >
        <Info size={18} />
      </button>
    </motion.div>
  );
}

interface SwipeDeckProps {
  recipes: Recipe[];
  onSwipeLeft: (recipe: Recipe) => void;
  onSwipeRight: (recipe: Recipe) => void;
  onInfo: (recipe: Recipe) => void;
}

export default function SwipeDeck({ recipes, onSwipeLeft, onSwipeRight, onInfo }: SwipeDeckProps) {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const visible = recipes.filter((r) => !dismissed.has(r.id)).slice(0, 3);

  if (visible.length === 0) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center px-8">
        <span className="text-6xl">🍽️</span>
        <p className="font-serif text-2xl font-bold text-text-primary">All caught up!</p>
        <p className="text-text-secondary text-sm">You've been through all recipes. Head to your Cookbook to revisit saved dishes.</p>
      </div>
    );
  }

  const handleSwipeLeft = (recipe: Recipe) => {
    setDismissed((prev) => new Set([...prev, recipe.id]));
    onSwipeLeft(recipe);
  };

  const handleSwipeRight = (recipe: Recipe) => {
    setDismissed((prev) => new Set([...prev, recipe.id]));
    onSwipeRight(recipe);
  };

  return (
    <AnimatePresence>
      {[...visible].reverse().map((recipe, reverseIdx) => {
        const idx = visible.length - 1 - reverseIdx;
        const isTop = idx === 0;
        return (
          <SwipeCard
            key={recipe.id}
            recipe={recipe}
            isTop={isTop}
            index={idx}
            onSwipeLeft={() => handleSwipeLeft(recipe)}
            onSwipeRight={() => handleSwipeRight(recipe)}
            onInfo={() => onInfo(recipe)}
          />
        );
      })}
    </AnimatePresence>
  );
}
