'use client';

import Link from 'next/link';
import BrandPattern from '../../../components/BrandPattern';
import { useLanguage } from '../../../context/LanguageContext';

const GALLERY_ITEMS = [
  { id: 1, src: '/images/dining-main.jpg', pos: 'center',      size: 'large' },
  { id: 2, src: '/images/hero.jpg',        pos: 'center 40%',  size: 'small' },
  { id: 3, src: '/images/table-detail.jpg',pos: 'center',      size: 'small' },
  { id: 4, src: '/images/interior-1.jpg',  pos: 'center',      size: 'wide' },
  { id: 5, src: '/images/lounge.jpg',      pos: 'center',      size: 'small' },
  { id: 6, src: '/images/interior-4.jpg',  pos: 'center',      size: 'small' },
  { id: 7, src: '/images/intimate.jpg',    pos: 'center 30%',  size: 'large' },
  { id: 8, src: '/images/interior-2.jpg',  pos: 'center',      size: 'small' },
  { id: 9, src: '/images/interior-3.jpg',  pos: 'center',      size: 'small' },
  { id: 10, src: '/images/exterior.jpg',   pos: 'center',      size: 'wide' },
  { id: 11, src: '/images/hall.jpg',       pos: 'center',      size: 'small' },
];

export default function GalleryPage() {
  const { t } = useLanguage();

  return (
    <>
      {/* Hero */}
      <section
        style={{
          position: 'relative',
          paddingTop: '140px',
          paddingBottom: '60px',
          overflow: 'hidden',
        }}
      >
        <img
          src="/images/interior-2.jpg"
          alt="Галерея VOHAS"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(160deg, rgba(14,64,55,0.88) 0%, rgba(21,89,76,0.85) 100%)',
          }}
        />
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 24px',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <nav
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.82rem',
              color: 'rgba(255,255,255,0.7)',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Link href="/" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>
              {t.gallery_page.breadHome}
            </Link>
            <span style={{ opacity: 0.5 }}>→</span>
            <span style={{ color: 'white', fontWeight: 500 }}>{t.gallery_page.heading}</span>
          </nav>
          <h1
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              fontWeight: 700,
              color: 'white',
              letterSpacing: '0.06em',
              lineHeight: 1,
              marginBottom: '16px',
              textShadow: '0 4px 30px rgba(0,0,0,0.15)',
            }}
          >
            {t.gallery_page.heading}
          </h1>
          <p
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontStyle: 'italic',
              fontSize: '1.2rem',
              color: 'rgba(255,255,255,0.88)',
            }}
          >
            {t.gallery_page.subheading}
          </p>
        </div>
      </section>

      <BrandPattern variant="footer" />

      {/* Gallery grid */}
      <section style={{ background: 'white', padding: '80px 0 100px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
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
              {t.gallery_page.eyebrow}
            </p>
            <h2
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: 'clamp(2.2rem, 4vw, 3rem)',
                fontWeight: 600,
                color: '#0E4037',
                marginBottom: '16px',
              }}
            >
              {t.gallery_page.heading2}
            </h2>
          </div>

          {/* Masonry-style grid with real photos */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gridAutoRows: '240px',
              gap: '16px',
            }}
            className="gallery-grid"
          >
            {GALLERY_ITEMS.map((item, index) => {
              let gridStyle = {};
              if (item.size === 'large') {
                gridStyle = { gridColumn: 'span 1', gridRow: 'span 2' };
              } else if (item.size === 'wide') {
                gridStyle = { gridColumn: 'span 2', gridRow: 'span 1' };
              }

              return (
                <div
                  key={item.id}
                  className="gallery-item card-hover"
                  style={{
                    ...gridStyle,
                    borderRadius: '10px',
                    overflow: 'hidden',
                    position: 'relative',
                    cursor: 'pointer',
                    background: '#1a1a1a',
                  }}
                >
                  <img
                    src={item.src}
                    alt={t.gallery_page.items[index]}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: item.pos,
                      transition: 'transform 0.6s ease',
                    }}
                    className="gallery-img"
                  />
                  {/* Gradient overlay */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(14,64,55,0.65) 0%, rgba(14,64,55,0.1) 40%, transparent 100%)',
                      transition: 'opacity 0.4s ease',
                    }}
                    className="gallery-overlay"
                  />
                  {/* Label */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: '16px 20px',
                      zIndex: 2,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'Playfair Display, Georgia, serif',
                        fontSize: '1.05rem',
                        fontWeight: 500,
                        color: 'white',
                        letterSpacing: '0.03em',
                      }}
                    >
                      {t.gallery_page.items[index]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#FCE8DD', padding: '80px 24px', textAlign: 'center' }}>
        <BrandPattern variant="section" />
        <div style={{ maxWidth: '500px', margin: '40px auto 0' }}>
          <h2
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(2rem, 4vw, 2.8rem)',
              fontWeight: 600,
              color: '#0E4037',
              marginBottom: '16px',
            }}
          >
            {t.gallery_page.ctaHeading}
          </h2>
          <p
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.95rem',
              color: '#777',
              lineHeight: 1.7,
              marginBottom: '32px',
            }}
          >
            {t.gallery_page.ctaDesc}
          </p>
          <a href="tel:+998992747070" className="btn-primary">
            {t.gallery_page.book}
          </a>
        </div>
      </section>

      <style>{`
        .gallery-item:hover .gallery-img {
          transform: scale(1.06);
        }
        .gallery-item:hover .gallery-overlay {
          opacity: 1.3;
        }
        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .gallery-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
