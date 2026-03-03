import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Shuffle, BookOpen, TrendingUp, SlidersHorizontal } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const tabs = [
  { to: '/app/discover', icon: Shuffle, label: 'Discover' },
  { to: '/app/cookbook', icon: BookOpen, label: 'Cookbook' },
  { to: '/app/popular', icon: TrendingUp, label: 'Popular' },
  { to: '/app/filters', icon: SlidersHorizontal, label: 'Filters' },
];

export default function AppLayout() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login', { replace: true });
    return null;
  }

  return (
    <div className="h-full flex flex-col" style={{ background: '#FDF8F3' }}>
      {/* Page content */}
      <div className="flex-1 overflow-hidden relative">
        <Outlet />
      </div>

      {/* Bottom tab bar */}
      <nav
        className="flex-shrink-0 flex items-center border-t"
        style={{
          background: '#FFFFFF',
          borderColor: '#E8DDD0',
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        {tabs.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center py-2.5 gap-1 transition-colors ${
                isActive ? 'text-primary' : 'text-text-muted'
              }`
            }
            style={({ isActive }) => ({ color: isActive ? '#C4622D' : '#B0A090' })}
          >
            {({ isActive }) => (
              <>
                <Icon size={22} strokeWidth={isActive ? 2.2 : 1.8} />
                <span className="text-xs font-semibold">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
