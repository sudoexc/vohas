'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { lang, switchLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('mobile-menu-open');
    } else {
      document.body.classList.remove('mobile-menu-open');
    }
  }, [menuOpen]);

  const navLinks = [
    { href: '/about', label: t.nav.about },
    { href: '/menu', label: t.nav.menu },
    { href: '/gallery', label: t.nav.gallery },
  ];

  const isActive = (href) => pathname === href;

  const LangToggle = () => (
    <div style={{ display: 'flex', gap: 0, alignItems: 'center' }}>
      {['ru', 'uz', 'en'].map((l, i) => (
        <span key={l} style={{ display: 'flex', alignItems: 'center' }}>
          {i > 0 && <span style={{ color: '#ddd', fontSize: '0.75rem' }}>|</span>}
          <button onClick={() => switchLang(l)} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px',
            fontFamily: 'DM Sans, sans-serif', fontSize: '0.8rem', fontWeight: lang === l ? 600 : 400,
            color: lang === l ? '#15594C' : '#aaa', letterSpacing: '0.05em',
          }}>{l.toUpperCase()}</button>
        </span>
      ))}
    </div>
  );

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'background 0.3s ease, box-shadow 0.3s ease',
        background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.96)',
        boxShadow: scrolled ? '0 2px 30px rgba(0,0,0,0.08)' : '0 1px 0 rgba(0,0,0,0.06)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '72px',
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none' }}>
          <span
            className="logo-text"
            style={{
              fontSize: '1.75rem',
              color: '#0E4037',
              letterSpacing: '0.14em',
            }}
          >
            VO
            <span style={{ color: '#E55D45' }}>H</span>
            AS
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '40px',
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 500,
                fontSize: '0.9rem',
                letterSpacing: '0.04em',
                color: isActive(link.href) ? '#15594C' : '#3a3a3a',
                textDecoration: 'none',
                borderBottom: isActive(link.href) ? '2px solid #15594C' : '2px solid transparent',
                paddingBottom: '2px',
                transition: 'color 0.2s ease, border-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                if (!isActive(link.href)) {
                  e.target.style.color = '#15594C';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive(link.href)) {
                  e.target.style.color = '#3a3a3a';
                }
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side: lang toggle + contact info + CTA */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
          className="header-right"
        >
          <LangToggle />

          <div
            style={{ textAlign: 'right', lineHeight: 1.3 }}
            className="header-contact"
          >
            <div
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 600,
                fontSize: '0.88rem',
                color: '#0E4037',
              }}
            >
              +998 99 274 70 70
            </div>
            <div
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 400,
                fontSize: '0.78rem',
                color: '#888',
                marginTop: '1px',
              }}
            >
              {t.header.hours}
            </div>
          </div>

          <a href="tel:+998992747070" className="btn-primary" style={{ whiteSpace: 'nowrap', fontSize: '0.85rem', padding: '11px 22px' }}>
            {t.header.book}
          </a>
        </div>

        {/* Mobile lang toggle (shown only on mobile, next to hamburger) */}
        <div className="mobile-lang-toggle">
          <LangToggle />
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            flexDirection: 'column',
            gap: '5px',
          }}
          className="hamburger"
        >
          <span
            style={{
              display: 'block',
              width: '24px',
              height: '2px',
              background: '#0E4037',
              transition: 'transform 0.3s ease, opacity 0.3s ease',
              transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
            }}
          />
          <span
            style={{
              display: 'block',
              width: '24px',
              height: '2px',
              background: '#0E4037',
              transition: 'opacity 0.3s ease',
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              display: 'block',
              width: '24px',
              height: '2px',
              background: '#0E4037',
              transition: 'transform 0.3s ease',
              transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
            }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: 'white',
            borderTop: '1px solid #f0f0f0',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
          className="mobile-menu"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: 500,
                fontSize: '1.1rem',
                color: isActive(link.href) ? '#15594C' : '#1a1a1a',
                textDecoration: 'none',
                padding: '8px 0',
                borderBottom: '1px solid #f5f5f5',
              }}
            >
              {link.label}
            </Link>
          ))}
          <div style={{ paddingTop: '8px' }}>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, color: '#0E4037', marginBottom: '4px' }}>
              +998 99 274 70 70
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.85rem', color: '#888' }}>
              {t.header.hours}
            </div>
          </div>
          <a href="tel:+998992747070" className="btn-primary" style={{ textAlign: 'center' }}>
            {t.header.book}
          </a>
        </div>
      )}

      <style>{`
        .mobile-lang-toggle { display: none; }
        @media (max-width: 1024px) {
          .header-contact { display: none !important; }
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .header-right { display: none !important; }
          .hamburger { display: flex !important; }
          .mobile-lang-toggle { display: flex; align-items: center; }
        }
        @media (min-width: 769px) {
          .mobile-menu { display: none !important; }
        }
      `}</style>
    </header>
  );
}
