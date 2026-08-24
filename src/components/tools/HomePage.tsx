import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { TOOLS, CLUSTERS } from '../../utils/toolsData';

export function HomePage() {
  const { selectedCategory } = useOutletContext<{ selectedCategory: string }>() || { selectedCategory: 'all' };

  const displayedClusters = selectedCategory === 'all'
    ? CLUSTERS
    : CLUSTERS.filter(c => c.id === selectedCategory);

  return (
    <div className="home-page">
      <div className="home-hero">
        <h1>
          PDF Toolkit — <span style={{ color: '#06b6d4' }}>offline</span> on this machine
        </h1>
        <p>
          Process, convert, compress and sanitize your files without ever uploading a single byte to remote servers. Fast, secure, and completely local.
        </p>
      </div>

      <div id="tools-grid">
        {displayedClusters.map(cluster => {
          const clusterTools = TOOLS.filter(t => t.cluster === cluster.id);
          return (
            <div key={cluster.id} style={{ marginBottom: '44px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: cluster.color, flexShrink: 0 }} />
                <h2 style={{ fontSize: '20px', fontWeight: '800', fontFamily: 'var(--font-display)', color: 'var(--text-main)' }}>
                  {cluster.name} Tools
                </h2>
                <span style={{ fontSize: '12px', color: 'var(--text-dim)', fontWeight: '600' }}>
                  ({clusterTools.length})
                </span>
              </div>

              <div className="home-grid">
                {clusterTools.map(tool => {
                  const IconComponent = (Icons as any)[tool.icon] || Icons.Code;
                  return (
                    <Link
                      key={tool.id}
                      to={tool.path}
                      style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                      <div className="home-tool-card">
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                            <div style={{
                              width: '42px',
                              height: '42px',
                              borderRadius: '10px',
                              background: `${cluster.color}25`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}>
                              <IconComponent size={22} color={cluster.color} strokeWidth={2} />
                            </div>
                          </div>

                          <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff', marginBottom: '6px', letterSpacing: '-0.3px' }}>
                            {tool.name}
                          </h3>
                          <p style={{ fontSize: '13px', color: '#8e8e93', lineHeight: '1.5' }}>
                            {tool.description}
                          </p>
                        </div>

                        <div style={{
                          marginTop: '20px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'flex-end'
                        }}>
                          <Icons.ChevronRight size={18} color="#8e8e93" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
