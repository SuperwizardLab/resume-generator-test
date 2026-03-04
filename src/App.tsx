import React, { useEffect } from 'react';
import { Routes, Route, Navigate, NavLink } from 'react-router-dom';
import TemplatesPage from './pages/Templates/TemplatesPage';
import ResumeCreatePage from './pages/ResumeCreate/ResumeCreatePage.tsx';
import { useAppSelector } from './hooks/useRedux';
import type { RootState } from './store';
import WebFont from 'webfontloader';

const App: React.FC = () => {
  const style = useAppSelector((state: RootState) => state.style);

  React.useEffect(() => {
    WebFont.load({
      google: { families: [style.fontFamily] },
    });
  }, [style.fontFamily]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', style.primaryColor);
    root.style.setProperty('--secondary-color', style.secondaryColor);
    root.style.setProperty('--text-color', style.textColor);
    root.style.setProperty('--background-color', style.backgroundColor);
    root.style.setProperty('--font-family', style.fontFamily);
  }, [style]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-screen-xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold"
              style={{ background: `linear-gradient(135deg, ${style.primaryColor}, ${style.secondaryColor})` }}
            >
              R
            </div>
            <span className="font-semibold text-gray-800 text-sm tracking-tight">ResumeBuilder</span>
          </div>

          {/* Nav */}
          <nav className="flex items-center gap-1">
            <NavLink
              to="/templates"
              className={({ isActive }: { isActive: boolean }) =>
                `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
                }`
              }
              style={({ isActive }: { isActive: boolean }) =>
                isActive ? { backgroundColor: style.primaryColor } : {}
              }
            >
              Templates
            </NavLink>
            <NavLink
              to="/resume/create"
              className={({ isActive }: { isActive: boolean }) =>
                `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
                }`
              }
              style={({ isActive }: { isActive: boolean }) =>
                isActive ? { backgroundColor: style.primaryColor } : {}
              }
            >
              Editor
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex flex-col overflow-hidden">
        <Routes>
          <Route path="/templates" element={<TemplatesPage />} />
          <Route path="/resume/create" element={<ResumeCreatePage />} />
          <Route path="*" element={<Navigate to="/templates" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
