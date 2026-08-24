import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { TopCategoryNav } from './TopCategoryNav';
import { Sidebar } from './Sidebar';
import * as Icons from 'lucide-react';

export function AppShell() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/' || location.pathname === '';

  const categoryLabels: Record<string, string> = {
    pdf: 'PDF Tools',
    image: 'Image Tools',
    convert: 'Conversion Tools',
    office: 'Office Tools',
    security: 'Security Tools',
    text: 'Text & Data Tools',
  };

  const currentCategoryKey = location.pathname.split('/')[1] || '';
  const categoryLabel = categoryLabels[currentCategoryKey] || 'Tools';

  const handleBackToCategory = () => {
    if (currentCategoryKey && categoryLabels[currentCategoryKey]) {
      setSelectedCategory(currentCategoryKey);
    }
    navigate('/');
  };

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!sidebarOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [sidebarOpen]);

  return (
    <div className={`app-shell${sidebarOpen ? ' sidebar-open' : ''}`}>
      <TopCategoryNav
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
      />
      <div className="app-body">
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden={!sidebarOpen}
        />
        <Sidebar
          selectedCategory={selectedCategory}
          onNavigate={() => setSidebarOpen(false)}
          onClose={() => setSidebarOpen(false)}
        />
        <main className="app-main">
          {!isHome && (
            <div className="app-main-back">
              <button onClick={handleBackToCategory} className="app-back-btn">
                <Icons.ArrowLeft size={16} />
                Back to {categoryLabel}
              </button>
            </div>
          )}
          <Outlet context={{ selectedCategory, setSelectedCategory }} />
        </main>
      </div>
    </div>
  );
}
