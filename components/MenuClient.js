'use client';

import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU').format(price) + ' сум';
}

const CATEGORY_GRADIENTS = {
  appetizers: 'linear-gradient(135deg, #F79651 0%, #E55D45 100%)',
  spreads: 'linear-gradient(135deg, #15594C 0%, #1a7a68 100%)',
  crudo: 'linear-gradient(135deg, #5b7fa6 0%, #3d5a80 100%)',
  breakfast: 'linear-gradient(135deg, #e8a838 0%, #d4892a 100%)',
  salads: 'linear-gradient(135deg, #4a9e6b 0%, #2d7a4f 100%)',
  soups: 'linear-gradient(135deg, #c0715a 0%, #a0513c 100%)',
  desserts: 'linear-gradient(135deg, #c97bab 0%, #a65c8e 100%)',
};

export default function MenuClient({ categories, dishes }) {
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id || '');
  const { t, lang } = useLanguage();

  const n = (obj) => (typeof obj === 'object' ? obj[lang] || obj.ru : obj);


  const filteredDishes = dishes.filter(
    (d) => d.active && d.category === activeCategory
  );

  const activeCat = categories.find((c) => c.id === activeCategory);

  return (
    <div>
      {/* Sticky tab bar */}
      <div
        style={{
          position: 'sticky',
          top: '72px',
          zIndex: 100,
          background: 'white',
          borderBottom: '1px solid #e8e8e8',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        }}
      >
        <div
          className="menu-tabs-container"
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 24px',
            overflowX: 'auto',
            scrollbarWidth: 'none',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: '0',
              minWidth: 'max-content',
            }}
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="menu-tab-btn"
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '18px 24px 16px',
                    fontFamily: 'DM Sans, sans-serif',
                    fontWeight: isActive ? 600 : 400,
                    fontSize: '0.88rem',
                    letterSpacing: '0.04em',
                    color: isActive ? '#15594C' : '#666',
                    borderBottom: isActive ? '2px solid #0E4037' : '2px solid transparent',
                    transition: 'color 0.2s ease, border-color 0.2s ease',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {lang === 'uz' ? cat.nameUz || cat.name : lang === 'en' ? cat.nameEn || cat.name : cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Category content */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '60px 24px 80px',
        }}
      >
        {/* Category heading */}
        <div style={{ marginBottom: '48px', textAlign: 'center' }}>
          <h2
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(2.2rem, 4vw, 3rem)',
              fontWeight: 600,
              color: '#0E4037',
              marginBottom: '8px',
            }}
          >
            {lang === 'uz' ? activeCat?.nameUz || activeCat?.name : activeCat?.name}
          </h2>
          <div
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.85rem',
              color: '#aaa',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            {activeCat?.nameEn}
          </div>
        </div>

        {/* Dishes grid or empty state */}
        {filteredDishes.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '80px 0',
              color: '#15594C',
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: '1.4rem',
              fontStyle: 'italic',
            }}
          >
            {t.menu.empty}
          </div>
        ) : (
          <div
            className="dish-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '28px',
            }}
          >
            {filteredDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} lang={lang} />
            ))}
          </div>
        )}
      </div>

      {/* All dishes section */}

      <style>{`
        .menu-tabs-container::-webkit-scrollbar { display: none; }
        .menu-tabs-container { -ms-overflow-style: none; scrollbar-width: none; }
        @media (max-width: 480px) {
          .menu-tab-btn { padding: 14px 16px 12px !important; font-size: 0.8rem !important; }
          .menu-tab-sub { display: none !important; }
        }
        @media (max-width: 600px) {
          .dish-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function DishCard({ dish, lang = 'ru' }) {
  const n = (obj) => (typeof obj === 'object' ? obj[lang] || obj.ru : obj);
  const gradient = CATEGORY_GRADIENTS[dish.category] || CATEGORY_GRADIENTS.appetizers;

  return (
    <div
      className="card-hover"
      style={{
        background: 'white',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
        border: '1px solid #f0f0f0',
      }}
    >
      {/* Card image area */}
      <div
        style={{
          height: '140px',
          background: gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: 'absolute',
            right: '-20px',
            top: '-20px',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.08)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '-10px',
            bottom: '-15px',
            width: '70px',
            height: '70px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)',
          }}
        />
        <span
          style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: '1.6rem',
            fontWeight: 600,
            color: 'rgba(255,255,255,0.9)',
            letterSpacing: '0.06em',
            position: 'relative',
            zIndex: 1,
            padding: '0 20px',
            textAlign: 'center',
          }}
        >
          {n(dish.name)}
        </span>
      </div>

      {/* Card content */}
      <div style={{ padding: '20px 22px 22px' }}>
        <p
          style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '0.88rem',
            color: '#666',
            lineHeight: 1.65,
            marginBottom: '16px',
          }}
        >
          {n(dish.description)}
        </p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span className="price-tag" style={{ fontSize: '1.05rem' }}>
            {formatPrice(dish.price)}
          </span>
        </div>
      </div>
    </div>
  );
}

function AllDishesSection({ categories, dishes, t, lang = 'ru' }) {
  const n = (obj) => (typeof obj === 'object' ? obj[lang] || obj.ru : obj);
  return (
    <div
      style={{
        background: '#FCE8DD',
        padding: '80px 0',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
        }}
      >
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
            {t.menu.fullMenu}
          </p>
          <h2
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(2.2rem, 4vw, 3rem)',
              fontWeight: 600,
              color: '#0E4037',
            }}
          >
            {t.menu.allMenu}
          </h2>
        </div>

        {categories.map((cat) => {
          const catDishes = dishes.filter((d) => d.active && d.category === cat.id);
          if (catDishes.length === 0) return null;

          return (
            <div key={cat.id} style={{ marginBottom: '60px' }}>
              {/* Category heading */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '16px',
                  marginBottom: '28px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid rgba(229,93,69,0.2)',
                }}
              >
                <h3
                  style={{
                    fontFamily: 'Playfair Display, Georgia, serif',
                    fontSize: '1.7rem',
                    fontWeight: 600,
                    color: '#0E4037',
                  }}
                >
                  {lang === 'uz' ? cat.nameUz || cat.name : cat.name}
                </h3>
                <span
                  style={{
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '0.82rem',
                    color: '#aaa',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  {cat.nameEn}
                </span>
              </div>

              {/* Dishes list */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                  gap: '0',
                }}
              >
                {catDishes.map((dish) => (
                  <div
                    key={dish.id}
                    style={{
                      padding: '18px 0',
                      borderBottom: '1px solid rgba(0,0,0,0.06)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '24px',
                      paddingRight: '24px',
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontFamily: 'Playfair Display, Georgia, serif',
                          fontSize: '1.1rem',
                          fontWeight: 600,
                          color: '#1a1a1a',
                          marginBottom: '4px',
                        }}
                      >
                        {n(dish.name)}
                      </div>
                      <div
                        style={{
                          fontFamily: 'DM Sans, sans-serif',
                          fontSize: '0.83rem',
                          color: '#777',
                          lineHeight: 1.5,
                        }}
                      >
                        {n(dish.description)}
                      </div>
                    </div>
                    <div
                      className="price-tag"
                      style={{
                        fontSize: '0.95rem',
                        whiteSpace: 'nowrap',
                        marginTop: '2px',
                      }}
                    >
                      {formatPrice(dish.price)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
