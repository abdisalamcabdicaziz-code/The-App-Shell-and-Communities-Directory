import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './core/layout/AppShell';
import { CommunitiesPage } from './core/pages/CommunitiesPage';
import { CommunityPage } from './core/pages/CommunityPage';
import { NotFoundPage } from './core/pages/NotFoundPage';
import { PLATFORM_MODULES } from './core/modules';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppShell modules={PLATFORM_MODULES} />}>
          <Route index element={<Navigate to="/communities" replace />} />
          <Route path="communities" element={<CommunitiesPage />} />
          <Route path="communities/:id" element={<CommunityPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
