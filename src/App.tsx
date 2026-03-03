import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SplashPage from './pages/SplashPage';
import LoginPage from './pages/LoginPage';
import AppLayout from './pages/app/AppLayout';
import DiscoverPage from './pages/app/DiscoverPage';
import CookbookPage from './pages/app/CookbookPage';
import PopularPage from './pages/app/PopularPage';
import FiltersPage from './pages/app/FiltersPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SplashPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="/app/discover" replace />} />
          <Route path="discover" element={<DiscoverPage />} />
          <Route path="cookbook" element={<CookbookPage />} />
          <Route path="popular" element={<PopularPage />} />
          <Route path="filters" element={<FiltersPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
