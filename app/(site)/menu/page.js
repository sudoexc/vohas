'use client';

import BrandPattern from '../../../components/BrandPattern';
import MenuClient from '../../../components/MenuClient';
import menuData from '../../../data/menu-data.json';
import Link from 'next/link';
import { useLanguage } from '../../../context/LanguageContext';

export default function MenuPage() {
  const { categories, dishes } = menuData;
  const { t } = useLanguage();

  return (
    <>
      {/* Hero banner */}
      <section
        style={{
          background: 'linear-gradient(160deg, #0E4037 0%, #15594C 100%)',
          paddingTop: '140px',
          paddingBottom: '60px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >

        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 24px',
            position: 'relative',
            zIndex: 2,
          }}
        >
          {/* Breadcrumb */}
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
            <Link
              href="/"
              style={{
                color: 'rgba(255,255,255,0.7)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
              }}
            >
              {t.menu.breadHome}
            </Link>
            <span style={{ opacity: 0.5 }}>→</span>
            <span style={{ color: 'white', fontWeight: 500 }}>{t.menu.heading}</span>
          </nav>

          {/* Heading */}
          <h1
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(3rem, 7vw, 5.5rem)',
              fontWeight: 700,
              color: 'white',
              letterSpacing: '0.08em',
              lineHeight: 1,
              marginBottom: '16px',
              textShadow: '0 4px 30px rgba(0,0,0,0.12)',
            }}
          >
            {t.menu.heading}
          </h1>
          <p
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontStyle: 'italic',
              fontSize: '1.2rem',
              color: 'rgba(255,255,255,0.85)',
            }}
          >
            {t.menu.subheading}
          </p>
        </div>
      </section>

      {/* Pattern transition */}
      <BrandPattern variant="footer" />

      {/* Menu with sticky tabs — client component */}
      <MenuClient categories={categories} dishes={dishes} />
    </>
  );
}
