import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CLUSTERS, TOOLS } from '../../utils/toolsData';
import * as Icons from 'lucide-react';
import { localAsset } from '../../utils/localAsset';

interface TopCategoryNavProps {
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function TopCategoryNav({
  selectedCategory,
  onSelectCategory,
  sidebarOpen,
  onToggleSidebar,
}: TopCategoryNavProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const filteredTools = searchQuery.trim()
    ? TOOLS.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()) || t.description.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const goHome = () => {
    onSelectCategory('all');
    navigate('/');
  };

  return (
    <header className="app-header">
      <button
        type="button"
        className="header-menu-btn"
        aria-label={sidebarOpen ? 'Close tools menu' : 'Open tools menu'}
        aria-expanded={sidebarOpen}
        onClick={onToggleSidebar}
      >
        {sidebarOpen ? <Icons.X size={20} /> : <Icons.Menu size={20} />}
      </button>

      <div className="header-brand" onClick={goHome}>
        <img
          src={localAsset('icon/logo_transparent.png')}
          alt="PDF Toolkit logo"
        />
        <div>
          <div className="header-brand-title">PDF Toolkit</div>
          <div className="header-brand-sub">100% Offline</div>
        </div>
      </div>

      <div className="header-cats">
        <button
          type="button"
          onClick={goHome}
          className="header-cat-btn"
          style={{
            fontWeight: selectedCategory === 'all' ? '600' : '500',
            background: selectedCategory === 'all' ? '#3a3a3c' : 'transparent',
            color: selectedCategory === 'all' ? '#ffffff' : '#8e8e93',
            boxShadow: selectedCategory === 'all' ? '0 1px 3px rgba(0,0,0,0.2)' : 'none',
          }}
        >
          Home
        </button>
        {CLUSTERS.map(cluster => (
          <button
            key={cluster.id}
            type="button"
            onClick={() => {
              onSelectCategory(cluster.id);
              navigate('/');
            }}
            className="header-cat-btn"
            style={{
              fontWeight: selectedCategory === cluster.id ? '600' : '500',
              background: selectedCategory === cluster.id ? '#3a3a3c' : 'transparent',
              color: selectedCategory === cluster.id ? '#ffffff' : '#8e8e93',
              boxShadow: selectedCategory === cluster.id ? '0 1px 3px rgba(0,0,0,0.2)' : 'none',
            }}
          >
            {cluster.name}
          </button>
        ))}
      </div>

      <div className="header-search">
        <div className="header-search-box">
          <Icons.Search size={16} color="#8e8e93" />
          <input
            type="text"
            placeholder="Search tools..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search tools"
          />
        </div>

        {filteredTools.length > 0 && (
          <div className="header-search-results">
            {filteredTools.map((t, index) => {
              const IconComponent = (Icons as any)[t.icon] || Icons.Code;
              return (
                <div
                  key={t.id}
                  className="header-search-item"
                  onClick={() => { navigate(t.path); setSearchQuery(''); }}
                  style={{
                    borderBottom: index < filteredTools.length - 1 ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
                  }}
                >
                  <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: 'rgba(255, 255, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <IconComponent size={14} color="#ffffff" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: '600', fontSize: '13px', color: '#ffffff', marginBottom: '2px' }}>{t.name}</div>
                    <div style={{ fontSize: '11px', color: '#8e8e93' }}>{t.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
