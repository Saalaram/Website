import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSiteContent } from '../../content/SiteContent';
import { ArrowRight, ArrowLeft, ChevronDown } from 'lucide-react';

// Slides and numbers come from the admin portal (Page content → Home — top slider).
const cssUrl = (url) => `url("${String(url || '').replace(/["\\\n]/g, '')}")`;

export default function HeroSection({ onOpenQuoteModal }) {
  const navigate = useNavigate();
  const hero = useSiteContent('aramHero');
  const SLIDES = hero.slides?.length ? hero.slides : [];
  const STATS = hero.stats || [];
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [visible, setVisible] = useState(true);

  const goTo = useCallback((idx) => {
    if (animating) return;
    setAnimating(true);
    setVisible(false);
    setTimeout(() => {
      setCurrent(idx);
      setVisible(true);
      setAnimating(false);
    }, 600);
  }, [animating]);

  const next = useCallback(() => goTo((current + 1) % SLIDES.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + SLIDES.length) % SLIDES.length), [current, goTo]);

  // Auto-advance every 6s
  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const slide = SLIDES[current % SLIDES.length] || { headline: '' };

  return (
    <section style={{ position: 'relative', height: 'calc(100dvh - var(--nav-h))', minHeight: '580px', marginTop: 'var(--nav-h)', overflow: 'hidden' }}>

      {/* Background image with cross-fade */}
      {SLIDES.map((s, i) => (
        <div key={s.id} style={{
          position: 'absolute', inset: 0,
          backgroundImage: cssUrl(s.image),
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'opacity 0.9s ease',
          opacity: i === current % SLIDES.length ? 1 : 0,
          zIndex: 0,
        }} />
      ))}

      {/* Dark gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(105deg, rgba(12,12,12,0.88) 0%, rgba(12,12,12,0.65) 55%, rgba(12,12,12,0.25) 100%)',
      }} />

      {/* Subtle grid */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
      }} />

      {/* Hero text content */}
      <div className="container" style={{
        position: 'relative', zIndex: 3,
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: '40px',
        paddingBottom: 'clamp(100px, 15vw, 140px)',
        gap: '40px',
      }}>
        <div className="hero-text-block">

          {/* Kicker */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '12px',
            marginBottom: '28px',
            color: 'var(--primary)',
            fontSize: '0.78rem', fontWeight: 700,
            letterSpacing: '0.22em', textTransform: 'uppercase',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s',
          }}>
            <span style={{ width: '40px', height: '1px', background: 'var(--primary)', display: 'block' }} />
            {slide.kicker}
          </div>

          {/* Headline — Manrope ExtraLight, 75% of previous size */}
          <h1 style={{
            fontFamily: "'Manrope', sans-serif",
            fontSize: 'clamp(2.4rem, 5.25vw, 5.85rem)',
            fontWeight: 200,
            lineHeight: 1.12,
            letterSpacing: '0.06em',
            color: '#fff',
            marginBottom: '22px',
            textTransform: 'uppercase',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s',
          }}>
            {String(slide.headline).split('\n').filter(Boolean).map((line, i) => (
              <span key={i} style={{
                display: 'block',
                color: i === 1 ? 'var(--primary)' : '#fff',
                fontWeight: i === 1 ? 300 : 200,
              }}>
                {line}
              </span>
            ))}
          </h1>

          {/* Sub copy */}
          <p style={{
            color: 'rgba(255,255,255,0.72)',
            fontSize: '1.08rem',
            lineHeight: '1.7',
            maxWidth: '540px',
            marginBottom: '40px',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.6s ease 0.3s, transform 0.6s ease 0.3s',
          }}>
            {slide.sub}
          </p>

          {/* CTAs */}
          <div
            className="hero-cta-group"
            style={{
              display: 'flex', flexWrap: 'wrap', gap: '14px',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(16px)',
              transition: 'opacity 0.6s ease 0.4s, transform 0.6s ease 0.4s',
            }}
          >
            {slide.ctaLabel && (
              <button
                onClick={() => (/^https?:\/\//.test(slide.ctaLink || '') ? (window.location.href = slide.ctaLink) : navigate(slide.ctaLink || '/'))}
                className="btn btn-primary"
              >
                {slide.ctaLabel} <ArrowRight size={18} />
              </button>
            )}
            <button onClick={onOpenQuoteModal} className="btn btn-secondary">
              Book Free Consultation
            </button>
          </div>
        </div>
      </div>

      {/* Slide navigation arrows */}
      <button onClick={prev} className="hero-arrow hero-arrow-prev" style={{
        position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
        zIndex: 4, width: '46px', height: '46px',
        background: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.2)',
        color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', backdropFilter: 'blur(8px)',
        transition: 'all 0.3s ease',
      }}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.borderColor = 'var(--primary)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
      >
        <ArrowLeft size={20} />
      </button>

      <button onClick={next} className="hero-arrow hero-arrow-next" style={{
        position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)',
        zIndex: 4, width: '46px', height: '46px',
        background: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.2)',
        color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', backdropFilter: 'blur(8px)',
        transition: 'all 0.3s ease',
      }}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.borderColor = 'var(--primary)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
      >
        <ArrowRight size={20} />
      </button>

      {/* Slide dots + counter */}
      <div style={{
        position: 'absolute', left: '50%', bottom: '100px',
        transform: 'translateX(-50%)',
        zIndex: 4, display: 'flex', alignItems: 'center', gap: '10px',
      }}>
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} style={{
            width: i === current % SLIDES.length ? '32px' : '8px',
            height: '2px',
            background: i === current % SLIDES.length ? 'var(--primary)' : 'rgba(255,255,255,0.35)',
            border: 'none', cursor: 'pointer',
            transition: 'all 0.4s ease',
          }} />
        ))}
      </div>

      {/* Bottom stats bar — dark glassmorphic panel */}
      <div className="hero-stats-bar" style={{
        position: 'absolute', bottom: 0, right: 0,
        zIndex: 4,
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        width: 'min(680px, 58%)',
        background: 'rgba(15, 15, 15, 0.92)',
        backdropFilter: 'blur(16px)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderLeft: '1px solid rgba(255,255,255,0.06)',
      }}>
        {STATS.map((stat, i) => (
          <div key={i} style={{
            padding: '28px 32px',
            borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.08)' : 'none',
          }}>
            <strong style={{
              display: 'block',
              color: 'var(--primary)',
              fontFamily: "'Playfair Display', serif",
              fontSize: '2.4rem', fontWeight: 700, lineHeight: 1,
            }}>
              {stat.value}
            </strong>
            <span style={{
              display: 'block', marginTop: '8px',
              color: 'rgba(255,255,255,0.55)',
              fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600,
            }}>
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <div style={{
        position: 'absolute', bottom: '16px', left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 4, display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '6px',
        color: 'rgba(255,255,255,0.4)', fontSize: '0.62rem',
        letterSpacing: '0.18em', textTransform: 'uppercase',
        animation: 'scrollBounce 2s ease-in-out infinite',
      }}>
        <ChevronDown size={20} />
      </div>

    </section>
  );
}
