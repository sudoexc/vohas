'use client';

import Link from 'next/link';
import BrandPattern from '../../../components/BrandPattern';
import { useLanguage } from '../../../context/LanguageContext';

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      {/* Hero */}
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
              {t.about_page.breadHome}
            </Link>
            <span style={{ opacity: 0.5 }}>→</span>
            <span style={{ color: 'white', fontWeight: 500 }}>{t.about_page.heading}</span>
          </nav>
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
            {t.about_page.heading}
          </h1>
          <p
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontStyle: 'italic',
              fontSize: '1.2rem',
              color: 'rgba(255,255,255,0.85)',
            }}
          >
            История, вкус и гостеприимство
          </p>
        </div>
      </section>

      <BrandPattern variant="footer" />

      {/* Philosophy section */}
      <section style={{ background: 'white', padding: '100px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '80px',
              alignItems: 'center',
            }}
            className="about-main-grid"
          >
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
                Наша история
              </p>
              <h2
                style={{
                  fontFamily: 'Playfair Display, Georgia, serif',
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 600,
                  color: '#0E4037',
                  lineHeight: 1.15,
                  marginBottom: '28px',
                }}
              >
                Рождённый из страсти<br />
                <em>к настоящей кухне</em>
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
                Ресторан VOHAS был основан с одной простой идеей: создать место, где каждый гость чувствует себя как дорогой друг дома. В сердце Термеза мы открыли двери для тех, кто ценит вкус, атмосферу и настоящее гостеприимство.
              </p>
              <p
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '1rem',
                  color: '#555',
                  lineHeight: 1.8,
                  marginBottom: '20px',
                }}
              >
                Название VOHAS несёт в себе символику — знак Ŏ над буквой O напоминает восходящее солнце, символ тепла и нового начала. Каждый ужин у нас — это новое начало приятных воспоминаний.
              </p>
              <p
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '1rem',
                  color: '#555',
                  lineHeight: 1.8,
                }}
              >
                Мы сочетаем богатые традиции узбекской кухни с элементами средиземноморской гастрономии, создавая уникальный опыт, который невозможно найти больше нигде в регионе.
              </p>
            </div>

            {/* Right: visual block */}
            <div
              style={{
                background: '#FCE8DD',
                borderRadius: '12px',
                padding: '60px 48px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  right: '-30px',
                  top: '-30px',
                  width: '160px',
                  height: '160px',
                  borderRadius: '50%',
                  border: '2px solid rgba(247,150,81,0.2)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: '-20px',
                  bottom: '-20px',
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  background: 'rgba(229,93,69,0.08)',
                }}
              />

              <blockquote
                style={{
                  fontFamily: 'Playfair Display, Georgia, serif',
                  fontStyle: 'italic',
                  fontSize: '1.5rem',
                  color: '#0E4037',
                  lineHeight: 1.6,
                  marginBottom: '28px',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                &ldquo;{t.footer.tagline}&rdquo;
              </blockquote>

              <div
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.85rem',
                  color: '#888',
                  fontWeight: 500,
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                — Команда VOHAS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values section */}
      <section style={{ background: '#FCE8DD', padding: '100px 0' }}>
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
              Наши принципы
            </p>
            <h2
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: 'clamp(2.2rem, 4vw, 3rem)',
                fontWeight: 600,
                color: '#0E4037',
              }}
            >
              Что нас отличает
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '28px',
            }}
            className="values-grid"
          >
            {[
              {
                icon: '◎',
                title: 'Свежие продукты',
                desc: 'Мы работаем только с проверенными местными фермерами и поставщиками. Каждый ингредиент — это забота о качестве.',
              },
              {
                icon: '◉',
                title: 'Авторские рецепты',
                desc: 'Наш шеф-повар создаёт уникальные блюда, вдохновлённые традициями Узбекистана и Средиземноморья.',
              },
              {
                icon: '⊕',
                title: 'Семейная атмосфера',
                desc: 'VOHAS — место для всей семьи. Мы создаём пространство, где комфортно и детям, и взрослым.',
              },
              {
                icon: '⊗',
                title: 'Безупречный сервис',
                desc: 'Наша команда готова выполнить любое пожелание гостя. Ваш комфорт — наш приоритет.',
              },
              {
                icon: '◌',
                title: 'Уютный интерьер',
                desc: 'Каждая деталь интерьера продумана так, чтобы создать атмосферу элегантного уюта и покоя.',
              },
              {
                icon: '◍',
                title: 'Традиции и инновации',
                desc: 'Мы чтим кулинарное наследие и при этом постоянно экспериментируем, удивляя постоянных гостей.',
              },
            ].map((val) => (
              <div
                key={val.title}
                className="card-hover"
                style={{
                  background: 'white',
                  borderRadius: '10px',
                  padding: '32px 28px',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
                }}
              >
                <div
                  style={{
                    fontSize: '2.2rem',
                    color: '#F79651',
                    marginBottom: '16px',
                    lineHeight: 1,
                  }}
                >
                  {val.icon}
                </div>
                <h3
                  style={{
                    fontFamily: 'Playfair Display, Georgia, serif',
                    fontSize: '1.35rem',
                    fontWeight: 600,
                    color: '#0E4037',
                    marginBottom: '12px',
                  }}
                >
                  {val.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '0.88rem',
                    color: '#666',
                    lineHeight: 1.65,
                  }}
                >
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / chef section */}
      <section style={{ background: 'white', padding: '100px 0' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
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
            Шеф-повар
          </p>
          <h2
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(2.2rem, 4vw, 3rem)',
              fontWeight: 600,
              color: '#0E4037',
              marginBottom: '32px',
            }}
          >
            Мастер за плитой
          </h2>

          {/* Chef visual */}
          <div
            style={{
              width: '160px',
              height: '160px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #F79651 0%, #E55D45 100%)',
              margin: '0 auto 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3.5rem',
              boxShadow: '0 12px 40px rgba(247,150,81,0.3)',
            }}
          >
            <span style={{ color: 'rgba(255,255,255,0.85)' }}>◎</span>
          </div>

          <p
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontStyle: 'italic',
              fontSize: '1.35rem',
              color: '#333',
              lineHeight: 1.7,
              marginBottom: '20px',
            }}
          >
            Каждое блюдо — это история. История о продукте, о традиции, о людях, которые когда-то готовили по этому рецепту. Я стараюсь сохранить эту историю и передать её нашим гостям.
          </p>
          <p
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.88rem',
              color: '#aaa',
              letterSpacing: '0.06em',
            }}
          >
            Шеф-повар VOHAS
          </p>
        </div>
      </section>

      <BrandPattern variant="section" />

      {/* CTA */}
      <section
        style={{
          background: 'linear-gradient(135deg, #F79651 0%, #E55D45 100%)',
          padding: '80px 24px',
          textAlign: 'center',
        }}
      >
        <h2
          style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 600,
            color: 'white',
            marginBottom: '16px',
          }}
        >
          Приходите познакомиться
        </h2>
        <p
          style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '1rem',
            color: 'rgba(255,255,255,0.85)',
            marginBottom: '36px',
          }}
        >
          {t.footer.address} — {t.footer.hours}
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="tel:+998992747070" className="btn-primary">
            {t.header.book}
          </a>
          <Link href="/menu" className="btn-outline">
            {t.nav.menu}
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .about-main-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .values-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 900px) and (min-width: 560px) {
          .values-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </>
  );
}
