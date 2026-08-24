import React from 'react';
import { NavLink } from 'react-router-dom';
import { TOOLS, CLUSTERS } from '../../utils/toolsData';
import * as Icons from 'lucide-react';

interface SidebarProps {
  selectedCategory: string;
  onNavigate?: () => void;
  onClose?: () => void;
}

export function Sidebar({ selectedCategory, onNavigate, onClose }: SidebarProps) {
  const renderIcon = (iconName: string, size: number = 16, color: string = 'currentColor') => {
    const IconComponent = (Icons as any)[iconName] || Icons.Code;
    return <IconComponent size={size} color={color} strokeWidth={2.5} />;
  };

  const navLinkStyle = (isActive: boolean, clusterColor: string = '#06b6d4') => ({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 14px',
    borderRadius: '10px',
    color: isActive ? '#ffffff' : '#8e8e93',
    background: isActive ? `${clusterColor}30` : 'transparent',
    textDecoration: 'none',
    fontSize: '13px',
    fontWeight: isActive ? '600' : '500',
    transition: 'all 0.15s ease',
    marginBottom: '4px',
    minHeight: '44px',
  });

  const mobileHead = (
    <div className="sidebar-mobile-head">
      <span>All tools</span>
      <button type="button" className="sidebar-close-btn" aria-label="Close tools menu" onClick={onClose}>
        <Icons.X size={18} />
      </button>
    </div>
  );

  if (selectedCategory === 'all') {
    return (
      <aside className="app-sidebar" aria-label="Tools">
        {mobileHead}
        <div className="sidebar-scroll">
          {CLUSTERS.map(cluster => {
            const clusterTools = TOOLS.filter(t => t.cluster === cluster.id);
            return (
              <div key={cluster.id} style={{ marginBottom: '24px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '11px',
                  fontWeight: '700',
                  color: cluster.color,
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  padding: '0 8px',
                  marginBottom: '10px'
                }}>
                  {renderIcon(cluster.icon, 14, cluster.color)}
                  {cluster.name}
                </div>

                {clusterTools.map(tool => (
                  <NavLink
                    key={tool.id}
                    to={tool.path}
                    onClick={onNavigate}
                    style={({ isActive }) => navLinkStyle(isActive, cluster.color)}
                    className="sidebar-link"
                  >
                    {({ isActive }) => (
                      <>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          opacity: isActive ? 1 : 0.7,
                          flexShrink: 0,
                        }}>
                          {renderIcon(tool.icon, 16, isActive ? cluster.color : '#8e8e93')}
                        </div>
                        <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                          {tool.name}
                        </span>
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            );
          })}
        </div>
      </aside>
    );
  }

  const visibleTools = TOOLS.filter(t => t.cluster === selectedCategory);
  const currentCluster = CLUSTERS.find(c => c.id === selectedCategory);
  const clusterColor = currentCluster ? currentCluster.color : '#06b6d4';

  return (
    <aside className="app-sidebar" aria-label="Tools">
      {mobileHead}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '0 8px 16px 8px',
        marginBottom: '16px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        fontSize: '13px',
        fontWeight: '700',
        color: clusterColor,
        textTransform: 'uppercase',
        letterSpacing: '0.8px'
      }}>
        {currentCluster && renderIcon(currentCluster.icon, 16, clusterColor)}
        {currentCluster ? `${currentCluster.name} Tools` : 'Tools'}
      </div>

      <div className="sidebar-scroll">
        {visibleTools.map(tool => (
          <NavLink
            key={tool.id}
            to={tool.path}
            onClick={onNavigate}
            style={({ isActive }) => navLinkStyle(isActive, clusterColor)}
          >
            {({ isActive }) => (
              <>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: isActive ? 1 : 0.7,
                  flexShrink: 0,
                }}>
                  {renderIcon(tool.icon, 16, isActive ? clusterColor : '#8e8e93')}
                </div>
                <span>{tool.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
