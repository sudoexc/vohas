'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import BrandPattern from '../../components/BrandPattern';
import menuData from '../../data/menu-data.json';
import { useLanguage } from '../../context/LanguageContext';

function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU').format(price) + ' сум';
}

export default function HomePage() {
  const { dailySpecials } = menuData;
  const { t, lang } = useLanguage();
  const n = (obj) => (typeof obj === 'object' ? obj[lang] || obj.ru : obj);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('is-visible');
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const kitchenPhotos = [
    '/images/interior-1.jpg',
    '/images/interior-3.jpg',
    '/images/interior-2.jpg',
    '/images/lounge.jpg',
  ];

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section
        style={{
          minHeight: '100vh',
          position: 'relative',
          overflow: 'hidden',
          paddingTop: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Background photo */}
        <img
          src="/images/hero.jpg"
          alt="VOHAS Restaurant"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 40%',
          }}
        />

        {/* Premium dark overlay — photo breathes through */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, rgba(10,40,34,0.55) 0%, rgba(10,40,34,0.45) 45%, rgba(10,40,34,0.72) 100%)',
          }}
        />

        {/* Decorative circles */}
        <div style={{ position: 'absolute', right: '-120px', top: '-120px', width: '500px', height: '500px', borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.12)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', left: '-100px', bottom: '-100px', width: '400px', height: '400px', borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.08)', pointerEvents: 'none' }} />

        {/* Hero content */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: '780px',
            padding: '60px 24px',
            textAlign: 'center',
          }}
        >
          {/* Thin accent line */}
          <div
            className="animate-fade-in-up"
            style={{ width: '32px', height: '1px', background: 'rgba(255,255,255,0.5)', margin: '0 auto 28px' }}
          />

          <p
            className="animate-fade-in-up"
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.72rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.7)',
              fontWeight: 400,
              marginBottom: '24px',
              textShadow: '0 1px 8px rgba(0,0,0,0.6)',
            }}
          >
            {t.hero.location}
          </p>

          <h1
            className="animate-fade-in-up delay-100"
            style={{
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: 'clamp(5rem, 12vw, 9rem)',
              fontWeight: 300,
              color: 'white',
              letterSpacing: '0.22em',
              lineHeight: 0.95,
              marginBottom: '40px',
              textShadow: '0 2px 40px rgba(0,0,0,0.35)',
            }}
          >
            VOHAS
          </h1>

          {/* Thin separator line */}
          <div className="animate-fade-in-up delay-200" style={{ display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'center', marginBottom: '28px' }}>
            <div style={{ height: '1px', width: '48px', background: 'rgba(255,255,255,0.3)' }} />
            <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.4)' }} />
            <div style={{ height: '1px', width: '48px', background: 'rgba(255,255,255,0.3)' }} />
          </div>

          <p
            className="animate-fade-in-up delay-200"
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 'clamp(1rem, 1.6vw, 1.2rem)',
              color: 'rgba(255,255,255,0.88)',
              lineHeight: 1.85,
              fontWeight: 300,
              letterSpacing: '0.02em',
              maxWidth: '540px',
              margin: '0 auto 52px',
              textShadow: '0 2px 24px rgba(0,0,0,0.9), 0 0 80px rgba(0,0,0,0.6)',
            }}
          >
            {t.hero.tagline1}<br />
            {t.hero.tagline2}
          </p>

          <div
            className="animate-fade-in-up delay-300 hero-buttons"
            style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <a
              href="tel:+998992747070"
              style={{
                background: '#15594C',
                color: 'white',
                padding: '14px 36px',
                borderRadius: '4px',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 500,
                fontSize: '0.82rem',
                letterSpacing: '0.1em',
                textDecoration: 'none',
                textTransform: 'uppercase',
              }}
            >
              {t.hero.book}
            </a>
            <Link
              href="/menu"
              style={{
                background: 'transparent',
                color: 'rgba(255,255,255,0.88)',
                padding: '14px 36px',
                borderRadius: '4px',
                border: '1px solid rgba(255,255,255,0.35)',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 400,
                fontSize: '0.82rem',
                letterSpacing: '0.1em',
                textDecoration: 'none',
                textTransform: 'uppercase',
              }}
            >
              {t.hero.viewMenu}
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="scroll-indicator"
          style={{
            position: 'absolute',
            bottom: '32px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            opacity: 0.6,
          }}
        >
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'white' }}>
            {t.hero.scrollDown}
          </p>
          <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.5)', animation: 'float 2s ease-in-out infinite' }} />
        </div>
      </section>

      {/* ─── ABOUT ────────────────────────────────────────────────────────── */}
      <section id="about" style={{ background: 'white', padding: '120px 0' }} data-reveal>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '80px',
              alignItems: 'center',
            }}
            className="about-grid"
          >
            {/* Left: real photo */}
            <div style={{ position: 'relative' }}>
              {/* Main photo */}
              <div
                className="about-photo"
                style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  aspectRatio: '4/5',
                  position: 'relative',
                  boxShadow: '0 24px 80px rgba(0,0,0,0.14)',
                }}
              >
                <img
                  src="/images/dining-main.jpg"
                  alt="Интерьер ресторана VOHAS"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                  }}
                />
                {/* Subtle teal overlay at bottom */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '40%',
                    background: 'linear-gradient(to top, rgba(14,64,55,0.55) 0%, transparent 100%)',
                  }}
                />
              </div>

              {/* Floating accent card */}
              <div
                className="floating-accent"
                style={{
                  position: 'absolute',
                  bottom: '-24px',
                  right: '-28px',
                  background: '#0E4037',
                  borderRadius: '10px',
                  padding: '20px 24px',
                  boxShadow: '0 12px 40px rgba(0,0,0,0.18)',
                  minWidth: '160px',
                }}
              >
                <div
                  style={{
                    fontFamily: 'Playfair Display, Georgia, serif',
                    fontSize: '2.4rem',
                    fontWeight: 700,
                    color: '#F79651',
                    lineHeight: 1,
                  }}
                >
                  4+
                </div>
                <div
                  style={{
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '0.75rem',
                    color: 'rgba(255,255,255,0.65)',
                    marginTop: '6px',
                    letterSpacing: '0.05em',
                  }}
                >
                  {t.about.yearsLabel}
                </div>
              </div>

              {/* Top-left accent */}
              <div
                style={{
                  position: 'absolute',
                  top: '-16px',
                  left: '-16px',
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  border: '1.5px solid rgba(229,93,69,0.25)',
                  pointerEvents: 'none',
                }}
              />
            </div>

            {/* Right: text */}
            <div>
              <p
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.78rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#E55D45',
                  fontWeight: 600,
                  marginBottom: '16px',
                }}
              >
                {t.about.eyebrow}
              </p>
              <h2
                style={{
                  fontFamily: 'Playfair Display, Georgia, serif',
                  fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
                  fontWeight: 600,
                  color: '#0E4037',
                  lineHeight: 1.15,
                  marginBottom: '28px',
                }}
              >
                {t.about.heading}
              </h2>
              <p
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '1rem',
                  color: '#555',
                  lineHeight: 1.8,
                  marginBottom: '20px',
                }}
              >
                {t.about.p1}
              </p>
              <p
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '1rem',
                  color: '#555',
                  lineHeight: 1.8,
                  marginBottom: '36px',
                }}
              >
                {t.about.p2}
              </p>

              <div style={{ display: 'flex', gap: '40px', marginBottom: '40px' }}>
                {[
                  { number: t.about.stat1n, label: t.about.stat1l },
                  { number: t.about.stat2n, label: t.about.stat2l },
                  { number: t.about.stat3n, label: t.about.stat3l },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div
                      style={{
                        fontFamily: 'Playfair Display, Georgia, serif',
                        fontSize: '2.2rem',
                        fontWeight: 700,
                        color: '#E55D45',
                        lineHeight: 1,
                      }}
                    >
                      {stat.number}
                    </div>
                    <div
                      style={{
                        fontFamily: 'DM Sans, sans-serif',
                        fontSize: '0.8rem',
                        color: '#999',
                        marginTop: '4px',
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/about" className="btn-primary">
                {t.about.readMore}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MARQUEE TICKER ───────────────────────────────────────────────── */}
      <div style={{ background: '#0E4037', padding: '18px 0', overflow: 'hidden' }}>
        <div className="marquee-wrapper">
          <div className="marquee-track">
            {[...Array(2)].map((_, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '32px' }}>
                {['VOHAS', 'ТЕРМЕЗ', 'УЗБЕКИСТАН', 'PREMIUM RESTAURANT', 'КАЖДЫЙ ДЕНЬ 9:00–00:00', 'VOHAS', 'FINE DINING', 'СЕМЕЙНЫЙ РЕСТОРАН', 'ТЕРМЕЗ', 'RESERVATIONS +998 99 274 70 70'].map((word, j) => (
                  <span key={j} style={{ display: 'inline-flex', alignItems: 'center', gap: '32px' }}>
                    <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.7rem', letterSpacing: '0.18em', color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{word}</span>
                    <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#F79651', opacity: 0.6, flexShrink: 0 }} />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ─── PHOTO MOSAIC ─────────────────────────────────────────────────── */}
      <section style={{ background: 'white', padding: '0' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 0.8fr 0.8fr',
          gridTemplateRows: '320px 280px',
          gap: '4px',
        }} className="mosaic-grid">
          {/* Big left — spans 2 rows */}
          <div className="mosaic-cell" style={{ gridRow: 'span 2', overflow: 'hidden', position: 'relative' }}>
            <img src="/images/dining-main.jpg" alt="" className="mosaic-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(14,64,55,0.5) 0%, transparent 50%)' }} />
          </div>
          {/* Top center */}
          <div className="mosaic-cell" style={{ overflow: 'hidden', position: 'relative' }}>
            <img src="/images/intimate.jpg" alt="" className="mosaic-img" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%' }} />
          </div>
          {/* Top right */}
          <div className="mosaic-cell" style={{ overflow: 'hidden', position: 'relative' }}>
            <img src="/images/table-detail.jpg" alt="" className="mosaic-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          {/* Bottom center */}
          <div className="mosaic-cell" style={{ overflow: 'hidden', position: 'relative' }}>
            <img src="/images/lounge.jpg" alt="" className="mosaic-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          {/* Bottom right — teal overlay with text */}
          <div className="mosaic-cell" style={{ overflow: 'hidden', position: 'relative', background: '#0E4037', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src="/images/exterior.jpg" alt="" className="mosaic-img" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }} />
            <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '24px' }}>
              <div style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 300, color: 'white', letterSpacing: '0.15em', lineHeight: 1 }}>VOHAS</div>
              <div style={{ height: '1px', width: '40px', background: '#F79651', margin: '12px auto' }} />
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.7rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>Термез, Узбекистан</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ATMOSPHERIC STRIP ────────────────────────────────────────────── */}
      <section
        className="atmospheric-strip"
        data-reveal
        style={{
          position: 'relative',
          height: '520px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src="/images/intimate.jpg"
          alt="Атмосфера ресторана"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 30%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgba(14,64,55,0.88) 0%, rgba(14,64,55,0.5) 50%, rgba(14,64,55,0.2) 100%)',
          }}
        />
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: '1280px',
            width: '100%',
            padding: '0 24px',
          }}
        >
          <div style={{ maxWidth: '520px' }}>
            <p
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.78rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#F79651',
                fontWeight: 500,
                marginBottom: '16px',
              }}
            >
              {t.atmosphere.eyebrow}
            </p>
            <h2
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 600,
                color: 'white',
                lineHeight: 1.2,
                marginBottom: '24px',
              }}
            >
              {t.atmosphere.heading1}<br />
              {t.atmosphere.heading2}
            </h2>
            <p
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '1rem',
                color: 'rgba(255,255,255,0.75)',
                lineHeight: 1.75,
                marginBottom: '32px',
              }}
            >
              {t.atmosphere.desc}
            </p>
            <a href="tel:+998992747070" className="btn-primary">
              {t.atmosphere.book}
            </a>
          </div>
        </div>
      </section>

      {/* Pattern divider */}
      <div style={{ background: '#FCE8DD', padding: '8px 0' }}>
        <BrandPattern variant="section" />
      </div>

      {/* ─── НАША КУХНЯ ───────────────────────────────────────────────────── */}
      <section style={{ background: '#FCE8DD', padding: '100px 0' }} data-reveal>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <p
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.78rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#E55D45',
                fontWeight: 600,
                marginBottom: '12px',
              }}
            >
              {t.kitchen.eyebrow}
            </p>
            <h2
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
                fontWeight: 600,
                color: '#0E4037',
                marginBottom: '16px',
              }}
            >
              {t.kitchen.heading}
            </h2>
            <p
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '1rem',
                color: '#777',
                maxWidth: '480px',
                margin: '0 auto',
                lineHeight: 1.7,
              }}
            >
              {t.kitchen.desc}
            </p>
          </div>

          {/* 4-card grid with real photos */}
          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}
            className="kitchen-grid"
          >
            {t.kitchen.items.map((card, idx) => (
              <div
                key={card.title}
                className="kitchen-card card-hover"
                style={{
                  borderRadius: '10px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                  background: 'white',
                  position: 'relative',
                }}
              >
                {/* Photo — full card height, desc reveals on hover */}
                <div
                  style={{
                    height: '300px',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={kitchenPhotos[idx]}
                    alt={card.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      transition: 'transform 0.6s ease',
                    }}
                    className="kitchen-card-img"
                  />
                  {/* Base overlay */}
                  <div
                    className="k-overlay"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(14,64,55,0.75) 0%, rgba(14,64,55,0.15) 55%, transparent 100%)',
                      opacity: 0.85,
                    }}
                  />
                  {/* Always-visible bottom label */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '14px',
                      left: '16px',
                      right: '16px',
                      zIndex: 2,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'DM Sans, sans-serif',
                        fontSize: '0.65rem',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.65)',
                        marginBottom: '3px',
                      }}
                    >
                      {card.sub}
                    </div>
                    <div
                      style={{
                        fontFamily: 'Playfair Display, Georgia, serif',
                        fontSize: '1.5rem',
                        fontWeight: 600,
                        color: 'white',
                        lineHeight: 1,
                      }}
                    >
                      {card.title}
                    </div>
                    {/* Reveal desc on hover */}
                    <p
                      className="k-desc"
                      style={{
                        fontFamily: 'DM Sans, sans-serif',
                        fontSize: '0.82rem',
                        color: 'rgba(255,255,255,0.78)',
                        lineHeight: 1.55,
                        marginTop: '8px',
                      }}
                    >
                      {card.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '52px' }}>
            <Link href="/menu" className="btn-primary">
              {t.kitchen.viewFull}
            </Link>
          </div>
        </div>
      </section>

      {/* Pattern divider */}
      <div style={{ background: 'white', padding: '8px 0' }}>
        <BrandPattern />
      </div>

      {/* ─── TABLE DETAIL STRIP ───────────────────────────────────────────── */}
      <section
        style={{
          background: 'white',
          padding: '100px 0',
        }}
        data-reveal
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 24px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'center',
          }}
          className="about-grid table-detail-grid"
        >
          {/* Text */}
          <div>
            <p
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.78rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#E55D45',
                fontWeight: 600,
                marginBottom: '16px',
              }}
            >
              {t.tableDetail.eyebrow}
            </p>
            <h2
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 600,
                color: '#0E4037',
                lineHeight: 1.2,
                marginBottom: '24px',
              }}
            >
              {t.tableDetail.heading1} <em>{''}</em><br />
              {t.tableDetail.heading2}
            </h2>
            <p
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '1rem',
                color: '#555',
                lineHeight: 1.8,
                marginBottom: '20px',
              }}
            >
              {t.tableDetail.p1}
            </p>
            <p
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '1rem',
                color: '#555',
                lineHeight: 1.8,
                marginBottom: '36px',
              }}
            >
              {t.tableDetail.p2}
            </p>
            <a href="tel:+998992747070" className="btn-primary">
              {t.tableDetail.book}
            </a>
          </div>

          {/* Photo */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 24px 80px rgba(0,0,0,0.12)',
                aspectRatio: '4/3',
              }}
            >
              <img
                src="/images/table-detail.jpg"
                alt="Сервировка стола"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            {/* Accent border */}
            <div
              style={{
                position: 'absolute',
                top: '16px',
                right: '-16px',
                bottom: '-16px',
                left: '16px',
                border: '1.5px solid rgba(247,150,81,0.3)',
                borderRadius: '12px',
                pointerEvents: 'none',
                zIndex: -1,
              }}
            />
          </div>
        </div>
      </section>

      {/* ─── БЛЮДА ДНЯ ────────────────────────────────────────────────────── */}
      <section style={{ background: '#f9f5f2', padding: '100px 0' }} data-reveal>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <p
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.78rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#E55D45',
                fontWeight: 600,
                marginBottom: '12px',
              }}
            >
              {t.daily.eyebrow}
            </p>
            <h2
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
                fontWeight: 600,
                color: '#0E4037',
              }}
            >
              {t.daily.heading}
            </h2>
          </div>

          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px' }}
            className="specials-grid"
          >
            {dailySpecials.map((special, idx) => (
              <div
                key={special.id}
                className="card-hover"
                style={{
                  borderRadius: '10px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
                  background: idx === 1 ? 'linear-gradient(180deg, #0E4037 0%, #15594C 100%)' : 'white',
                  position: 'relative',
                }}
              >
                {/* Badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    background: idx === 1 ? '#F79651' : '#E55D45',
                    color: 'white',
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    padding: '4px 10px',
                    borderRadius: '4px',
                    zIndex: 2,
                  }}
                >
                  {special.badge}
                </div>

                {/* Image placeholder with brand accent */}
                <div
                  style={{
                    height: '160px',
                    background:
                      idx === 0
                        ? 'linear-gradient(135deg, #F79651 0%, #E55D45 100%)'
                        : idx === 1
                        ? 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)'
                        : 'linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderBottom: idx === 1 ? '1px solid rgba(255,255,255,0.08)' : '1px solid #f0e8e4',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Playfair Display, Georgia, serif',
                      fontSize: '3rem',
                      fontWeight: 300,
                      color: 'rgba(255,255,255,0.5)',
                      letterSpacing: '0.1em',
                    }}
                  >
                    {idx === 0 ? 'VŎ' : idx === 1 ? '◎' : '◈'}
                  </span>
                </div>

                <div style={{ padding: '24px 24px 28px' }}>
                  <h3
                    style={{
                      fontFamily: 'Playfair Display, Georgia, serif',
                      fontSize: '1.45rem',
                      fontWeight: 600,
                      color: idx === 1 ? 'white' : '#0E4037',
                      marginBottom: '10px',
                      lineHeight: 1.2,
                    }}
                  >
                    {n(special.name)}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: '0.87rem',
                      color: idx === 1 ? 'rgba(255,255,255,0.65)' : '#777',
                      lineHeight: 1.65,
                      marginBottom: '20px',
                    }}
                  >
                    {n(special.description)}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        fontFamily: 'DM Sans, sans-serif',
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: idx === 1 ? '#F79651' : '#15594C',
                      }}
                    >
                      {formatPrice(special.price)}
                    </span>
                    <a
                      href="tel:+998992747070"
                      style={{
                        fontFamily: 'DM Sans, sans-serif',
                        fontSize: '0.82rem',
                        color: idx === 1 ? 'rgba(255,255,255,0.55)' : '#E55D45',
                        textDecoration: 'none',
                        borderBottom: `1px solid ${idx === 1 ? 'rgba(255,255,255,0.25)' : 'rgba(229,93,69,0.35)'}`,
                        paddingBottom: '1px',
                      }}
                    >
                      {t.daily.order}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ───────────────────────────────────────────────────── */}
      <section style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Photo layer */}
        <img
          src="/images/hall.jpg"
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
        {/* Dark teal overlay — clean, premium */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(14, 64, 55, 0.92)',
          }}
        />

        {/* Content */}
        <div
          className="cta-content"
          style={{
            position: 'relative',
            zIndex: 1,
            maxWidth: '860px',
            margin: '0 auto',
            padding: '110px 24px',
            textAlign: 'center',
          }}
        >
          {/* Top thin line accent */}
          <div
            style={{
              width: '40px',
              height: '1px',
              background: '#F79651',
              margin: '0 auto 32px',
              opacity: 0.8,
            }}
          />

          <p
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.72rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#F79651',
              fontWeight: 500,
              marginBottom: '24px',
              opacity: 0.9,
            }}
          >
            {t.cta.hours}
          </p>

          <h2
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(2.4rem, 5vw, 4rem)',
              fontWeight: 600,
              color: 'white',
              lineHeight: 1.2,
              marginBottom: '48px',
              letterSpacing: '0.01em',
            }}
          >
            {t.cta.heading1}<br />
            {t.cta.heading2}
          </h2>

          {/* Phone — big and clean */}
          <a
            href="tel:+998992747070"
            style={{
              display: 'inline-block',
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
              fontWeight: 600,
              color: 'white',
              textDecoration: 'none',
              letterSpacing: '0.04em',
              marginBottom: '40px',
              transition: 'color 0.2s',
            }}
          >
            +998 99 274 70 70
          </a>

          {/* Bottom actions */}
          <div
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginTop: '8px',
            }}
          >
            <a
              href="tel:+998992747070"
              style={{
                background: '#F79651',
                color: 'white',
                padding: '13px 36px',
                borderRadius: '4px',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 600,
                fontSize: '0.88rem',
                letterSpacing: '0.05em',
                textDecoration: 'none',
                textTransform: 'uppercase',
              }}
            >
              {t.cta.call}
            </a>
            <a
              href="mailto:info@vohas.uz"
              style={{
                background: 'transparent',
                color: 'rgba(255,255,255,0.75)',
                padding: '13px 36px',
                borderRadius: '4px',
                border: '1px solid rgba(255,255,255,0.2)',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 400,
                fontSize: '0.88rem',
                letterSpacing: '0.05em',
                textDecoration: 'none',
              }}
            >
              info@vohas.uz
            </a>
          </div>

          {/* Bottom thin line accent */}
          <div
            style={{
              width: '40px',
              height: '1px',
              background: 'rgba(255,255,255,0.2)',
              margin: '48px auto 0',
            }}
          />
        </div>
      </section>

    </>
  );
}
