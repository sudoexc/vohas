'use client';

import Link from 'next/link';
import BrandPattern from './BrandPattern';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer style={{ background: '#0E4037', color: 'white' }}>
      <BrandPattern variant="footer" />

      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '72px 24px 48px',
        }}
      >
        {/* 3-column grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '48px',
          }}
          className="footer-grid"
        >
          {/* Col 1: Logo + tagline */}
          <div>
            <div style={{ marginBottom: '20px' }}>
              <span
                className="logo-text"
                style={{
                  fontSize: '2rem',
                  color: 'white',
                  letterSpacing: '0.14em',
                }}
              >
                VO
                <span style={{ color: '#F79651' }}>H</span>
                AS
              </span>
            </div>
            <p
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontStyle: 'italic',
                fontSize: '1.05rem',
                color: 'rgba(255,255,255,0.7)',
                lineHeight: 1.7,
                marginBottom: '24px',
              }}
            >
              {t.footer.tagline}
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a
                href="tel:+998992747070"
                className="btn-primary"
                style={{ fontSize: '0.82rem', padding: '10px 18px' }}
              >
                {t.header.book}
              </a>
            </div>
          </div>

          {/* Col 2: Contact */}
          <div>
            <h4
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: '1.3rem',
                fontWeight: 600,
                color: '#F79651',
                marginBottom: '20px',
                letterSpacing: '0.04em',
              }}
            >
              {t.footer.contact}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <a
                href="tel:+998992747070"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  color: 'rgba(255,255,255,0.85)',
                  textDecoration: 'none',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.93rem',
                  transition: 'color 0.2s ease',
                }}
              >
                <span style={{ color: '#F79651', fontSize: '1.1rem' }}>✆</span>
                +998 99 274 70 70
              </a>
              <a
                href="mailto:info@vohas.uz"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  color: 'rgba(255,255,255,0.85)',
                  textDecoration: 'none',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.93rem',
                }}
              >
                <span style={{ color: '#F79651', fontSize: '1.1rem' }}>✉</span>
                info@vohas.uz
              </a>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  color: 'rgba(255,255,255,0.85)',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.93rem',
                }}
              >
                <span style={{ color: '#F79651', fontSize: '1.1rem' }}>◷</span>
                {t.footer.hours}
              </div>
            </div>
          </div>

          {/* Col 3: Location */}
          <div>
            <h4
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: '1.3rem',
                fontWeight: 600,
                color: '#F79651',
                marginBottom: '20px',
                letterSpacing: '0.04em',
              }}
            >
              {t.footer.visit}
            </h4>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                color: 'rgba(255,255,255,0.85)',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.93rem',
                lineHeight: 1.6,
                marginBottom: '20px',
              }}
            >
              <span style={{ color: '#F79651', fontSize: '1.1rem', marginTop: '1px' }}>⌖</span>
              <div>
                {t.footer.address}<br />
                <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem' }}>
                  {t.footer.addressSub}
                </span>
              </div>
            </div>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { href: '/about', label: t.nav.about },
                { href: '/menu', label: t.nav.menu },
                { href: '/gallery', label: t.nav.gallery },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    color: 'rgba(255,255,255,0.6)',
                    textDecoration: 'none',
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '0.88rem',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            margin: '48px 0 28px',
            height: '1px',
            background: 'rgba(255,255,255,0.1)',
          }}
        />

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <p
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.82rem',
              color: 'rgba(255,255,255,0.4)',
            }}
          >
            © 2024 VOHAS. {t.footer.rights}
          </p>
          <p
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.82rem',
              color: 'rgba(255,255,255,0.4)',
            }}
          >
            {t.footer.address}
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </footer>
  );
}
