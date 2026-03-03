import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useRecipeStore } from '../../store/recipeStore';
import { useAuthStore } from '../../store/authStore';
import { Difficulty } from '../../types/recipe';

const CUISINES = ['Mediterranean', 'Italian', 'Greek', 'Lebanese', 'Middle Eastern', 'Moroccan', 'Asian-Fusion'];
const DIFFICULTIES: Difficulty[] = ['Easy', 'Medium', 'Hard'];
const TIME_OPTIONS = [
  { label: '≤ 15 min', value: 15 },
  { label: '≤ 30 min', value: 30 },
  { label: '≤ 60 min', value: 60 },
  { label: 'Any', value: null },
];

const diffColor = (d: Difficulty) =>
  d === 'Easy' ? { bg: '#4CAF6E', text: '#fff' } :
  d === 'Medium' ? { bg: '#E8A030', text: '#fff' } :
  { bg: '#E85444', text: '#fff' };

export default function FiltersPage() {
  const navigate = useNavigate();
  const { filters, setFilters, resetDeck } = useRecipeStore();
  const { user, signOut } = useAuthStore();

  const toggleCuisine = (c: string) =>
    setFilters({ cuisines: filters.cuisines.includes(c) ? filters.cuisines.filter((x) => x !== c) : [...filters.cuisines, c] });

  const toggleDifficulty = (d: Difficulty) =>
    setFilters({ difficulty: filters.difficulty.includes(d) ? filters.difficulty.filter((x) => x !== d) : [...filters.difficulty, d] });

  const hasFilters = filters.cuisines.length > 0 || filters.difficulty.length > 0 || filters.maxCookTime !== null;

  const handleSignOut = () => {
    signOut();
    navigate('/login', { replace: true });
  };

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="mb-6">
      <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: '#B0A090' }}>{title}</p>
      {children}
    </div>
  );

  return (
    <div className="h-full flex flex-col" style={{ background: '#FDF8F3' }}>
      {/* Header */}
      <div className="px-5 pt-5 pb-4 flex items-center justify-between flex-shrink-0 border-b" style={{ borderColor: '#F0EAE0' }}>
        <div>
          <h1 className="font-serif text-2xl font-bold" style={{ color: '#2D1B0E' }}>Filters</h1>
          <p className="text-xs mt-0.5" style={{ color: '#B0A090' }}>Personalise your feed</p>
        </div>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#C4622D18' }}>
          <SlidersHorizontal size={18} style={{ color: '#C4622D' }} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        {/* Cuisine */}
        <Section title="Cuisine">
          <div className="flex flex-wrap gap-2">
            {CUISINES.map((c) => {
              const active = filters.cuisines.includes(c);
              return (
                <button
                  key={c}
                  onClick={() => toggleCuisine(c)}
                  className="px-3.5 py-2 rounded-full text-xs font-semibold transition-all"
                  style={{
                    background: active ? '#C4622D' : '#F5EFE8',
                    color: active ? '#FFFFFF' : '#7A6855',
                    border: active ? 'none' : '1.5px solid #E8DDD0',
                  }}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </Section>

        {/* Difficulty */}
        <Section title="Difficulty">
          <div className="flex gap-3">
            {DIFFICULTIES.map((d) => {
              const active = filters.difficulty.includes(d);
              const col = diffColor(d);
              return (
                <button
                  key={d}
                  onClick={() => toggleDifficulty(d)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all"
                  style={{
                    background: active ? col.bg : '#F5EFE8',
                    color: active ? col.text : '#7A6855',
                    border: active ? 'none' : '1.5px solid #E8DDD0',
                  }}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </Section>

        {/* Time */}
        <Section title="Total Time">
          <div className="flex flex-wrap gap-2">
            {TIME_OPTIONS.map((opt) => {
              const active = filters.maxCookTime === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  onClick={() => setFilters({ maxCookTime: opt.value })}
                  className="px-4 py-2 rounded-full text-xs font-semibold transition-all"
                  style={{
                    background: active ? '#C4622D' : '#F5EFE8',
                    color: active ? '#FFFFFF' : '#7A6855',
                    border: active ? 'none' : '1.5px solid #E8DDD0',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </Section>

        {/* Reset */}
        {hasFilters && (
          <button
            onClick={() => { setFilters({ cuisines: [], difficulty: [], maxCookTime: null }); resetDeck(); }}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-semibold mb-6 transition-all active:scale-95"
            style={{ border: '1.5px solid #C4622D', color: '#C4622D' }}
          >
            <RotateCcw size={15} />
            Clear filters & reset deck
          </button>
        )}

        {/* Divider */}
        <div className="h-px mb-6" style={{ background: '#E8DDD0' }} />

        {/* Account */}
        <Section title="Account">
          {user && (
            <div
              className="flex items-center gap-3 p-3.5 rounded-2xl mb-3"
              style={{ background: '#FFFFFF', border: '1px solid #F0EAE0' }}
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-lg"
                style={{ background: '#C4622D' }}
              >
                {(user.displayName ?? 'G').charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate" style={{ color: '#2D1B0E' }}>{user.displayName ?? 'Guest'}</p>
                <p className="text-xs" style={{ color: '#B0A090' }}>{user.email ?? 'Guest user'}</p>
              </div>
            </div>
          )}

          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95"
            style={{ background: '#E8544410', color: '#E85444', border: '1px solid #E8544430' }}
          >
            <LogOut size={16} />
            Sign out
          </button>
        </Section>

        <p className="text-center text-xs pb-4" style={{ color: '#B0A090' }}>Cuoco · v1.0.0 · Recipes worth cooking</p>
      </div>
    </div>
  );
}
