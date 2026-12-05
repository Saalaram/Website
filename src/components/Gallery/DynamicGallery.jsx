import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  MapPin, 
  Maximize2, 
  Calendar, 
  Maximize, 
  Layers, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight,
  X 
} from 'lucide-react';
import { getProjects } from '../../api';
import { initialProjects } from '../../content/sampleData';

export default function DynamicGallery() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeLightbox, setActiveLightbox] = useState(null);

  // Projects from the admin portal; built-in examples until there are some.
  const [allProjects, setAllProjects] = useState(null);
  useEffect(() => {
    let cancelled = false;
    getProjects('All').then((items) => {
      if (cancelled) return;
      setAllProjects(items?.length ? items : initialProjects);
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!allProjects) return;
    setProjects(activeCategory === 'All' ? allProjects : allProjects.filter((p) => p.category === activeCategory));
  }, [allProjects, activeCategory]);

  const categories = ['All', 'Construction', 'Interiors'];

  return (
    <section id="gallery" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', margin: '0 0 50px 0' }}>
          <div className="eyebrow" style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '18px', justifyContent: 'center' }}>
            <Sparkles size={16} /> Portfolio
          </div>
          <h2 style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: 'clamp(2.2rem, 4vw, 3.6rem)',
            color: 'var(--dark)',
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
            marginBottom: '22px',
            textAlign: 'center',
          }}>
            Project <span style={{ color: 'var(--primary)' }}>Showcase & Portfolio</span>
          </h2>
          <p style={{
            textAlign: 'center',
            color: 'var(--muted)',
            fontSize: '1.03rem',
            lineHeight: '1.7',
            maxWidth: '650px',
            margin: '0 auto',
          }}>
            Explore structural civil engineering achievements and architectural window/door installation projects delivered with perfection.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs" style={{ justifyContent: 'center', marginBottom: '45px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat === 'All' ? 'All Portfolio Works' : cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
            <p>Loading projects…</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}>
            {projects.map((proj) => (
              <div 
                key={proj.id} 
                className="glass-card" 
                onClick={() => setActiveLightbox(proj)}
                style={{
                  overflow: 'hidden',
                  cursor: 'pointer',
                  position: 'relative',
                  group: 'true'
                }}
              >
                {/* Image Cover */}
                <div style={{ height: '280px', position: 'relative', overflow: 'hidden' }}>
                  <img 
                    src={proj.coverImage || proj.images?.[0] || '/assets/images/Civil.png'} 
                    alt={proj.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(15, 17, 21, 0.95) 0%, rgba(15, 17, 21, 0.2) 60%, transparent 100%)'
                  }} />

                  <span className="badge badge-gold" style={{ position: 'absolute', top: '15px', left: '15px' }}>
                    {proj.category}
                  </span>

                  <div style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(10px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFF'
                  }}>
                    <Maximize2 size={16} />
                  </div>

                  {/* Title & Metadata overlay */}
                  <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px' }}>
                    <h3 style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: '1.25rem', color: '#FFF', marginBottom: '0.4rem' }}>
                      {proj.title}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <MapPin size={13} color="var(--primary)" /> {proj.location}
                      </span>
                      {proj.squareFeet && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Maximize size={13} color="var(--primary)" /> {proj.squareFeet}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Explore all projects button */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
          <button
            onClick={() => {
              navigate('/projects');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bouncing-services-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '16px',
              padding: '18px 42px',
              backgroundColor: '#b68c5a',
              color: '#171817',
              fontFamily: "'Lato', sans-serif",
              fontSize: '1.15rem',
              fontWeight: 700,
              border: 'none',
              borderRadius: '2px',
              cursor: 'pointer',
              boxShadow: '0 10px 30px rgba(182, 140, 90, 0.35)',
              letterSpacing: '0.02em',
              transition: 'all 0.3s ease',
            }}
          >
            <span>Explore all projects</span>
            <ArrowRight size={22} style={{ strokeWidth: 2.2 }} />
          </button>
        </div>

        {/* Lightbox Modal */}
        {activeLightbox && (
          <div className="modal-overlay" onClick={() => setActiveLightbox(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ position: 'relative', height: '420px', background: '#000' }}>
                <img 
                  src={activeLightbox.coverImage || activeLightbox.images?.[0] || '/assets/images/Civil.png'} 
                  alt={activeLightbox.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button 
                  onClick={() => setActiveLightbox(null)}
                  style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    background: 'rgba(0,0,0,0.7)',
                    color: '#FFF',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <X size={20} />
                </button>
              </div>

              <div style={{ padding: '2.5rem' }}>
                <span className="badge badge-gold" style={{ marginBottom: '0.8rem' }}>{activeLightbox.category}</span>
                <h3 style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: '2rem', color: '#FFF', marginBottom: '1rem' }}>
                  {activeLightbox.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                  {activeLightbox.description}
                </p>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                  gap: '1.5rem',
                  background: 'var(--bg-surface-elevated)',
                  padding: '1.5rem',
                  borderRadius: '12px'
                }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Client / Developer</span>
                    <div style={{ color: '#FFF', fontWeight: 600 }}>{activeLightbox.clientName || 'Private Owner'}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Site Location</span>
                    <div style={{ color: '#FFF', fontWeight: 600 }}>{activeLightbox.location}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Project Scale</span>
                    <div style={{ color: '#FFF', fontWeight: 600 }}>{activeLightbox.squareFeet || 'Custom Execution'}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Completion Year</span>
                    <div style={{ color: '#FFF', fontWeight: 600 }}>{activeLightbox.year || '2025'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
