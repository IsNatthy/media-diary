import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage }    from '../features/auth/pages/LoginPage';
import { RegisterPage } from '../features/auth/pages/RegisterPage';
import { LibraryPage }  from '../features/library/pages/LibraryPage';
import { WatchlistPage } from '../features/library/pages/WatchlistPage';
import { CatalogPage }     from '../features/catalog/pages/CatalogPage';
import { MovieDetailPage } from '../features/catalog/pages/MovieDetailPage';
import { GamePage } from '../features/game/pages/GamePage';
import { LogPage } from '../features/log/pages/LogPage';
import { ProfilePage } from '../features/profile/pages/ProfilePage';
import { PrivateRoute } from './PrivateRoute';

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<PrivateRoute />}>
          <Route path="/"         element={<Navigate to="/diary" replace />} />
          <Route path="/diary"     element={<LibraryPage />} />
          <Route path="/watchlist" element={<WatchlistPage />} />
          <Route path="/catalog"             element={<CatalogPage />} />
          <Route path="/movies/:tmdbId"      element={<MovieDetailPage />} />
          <Route path="/game" element={<GamePage />} />
          <Route path="/log" element={<LogPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};