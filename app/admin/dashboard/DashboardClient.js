'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';

const fmt = (p) => new Intl.NumberFormat('ru-RU').format(p);

// ─── Toggle Switch ──────────────────────────────────────────────────────────
function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={onChange}
      style={{
        position: 'relative',
        width: '44px',
        height: '24px',
        borderRadius: '12px',
        border: 'none',
        background: checked ? '#15594C' : 'rgba(0,0,0,0.15)',
        cursor: 'pointer',
        transition: 'background 0.2s',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: '3px',
          left: checked ? '23px' : '3px',
          width: '18px',
          height: '18px',
          borderRadius: '50%',
          background: 'white',
          boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
          transition: 'left 0.2s',
        }}
      />
    </button>
  );
}

// ─── Modal ──────────────────────────────────────────────────────────────────
function Modal({ mode, dish, categories, onClose, onSave }) {
  const [langTab, setLangTab] = useState('ru');
  const [form, setForm] = useState({
    nameRu: (typeof dish?.name === 'object' ? dish.name.ru : dish?.name) || '',
    nameUz: (typeof dish?.name === 'object' ? dish.name.uz : '') || '',
    nameEn: (typeof dish?.name === 'object' ? dish.name.en : '') || '',
    descRu: (typeof dish?.description === 'object' ? dish.description.ru : dish?.description) || '',
    descUz: (typeof dish?.description === 'object' ? dish.description.uz : '') || '',
    descEn: (typeof dish?.description === 'object' ? dish.description.en : '') || '',
    price: dish?.price || '',
    category: dish?.category || categories[0]?.id || '',
  });
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');

  async function handleSave() {
    if (!form.nameRu.trim() || !form.price || !form.category) {
      setErr('Заполните название на РУ, цену и категорию');
      return;
    }
    setSaving(true);
    setErr('');
    await onSave({
      name: { ru: form.nameRu.trim(), uz: form.nameUz.trim() || form.nameRu.trim(), en: form.nameEn.trim() || form.nameRu.trim() },
      description: { ru: form.descRu.trim(), uz: form.descUz.trim() || form.descRu.trim(), en: form.descEn.trim() || form.descRu.trim() },
      price: Number(form.price),
      category: form.category,
    });
    setSaving(false);
  }

  const tabBtn = (tab, label) => ({
    background: langTab === tab ? '#0E4037' : '#f0f0f0',
    color: langTab === tab ? 'white' : '#666',
    border: 'none', borderRadius: '6px', padding: '7px 20px',
    fontFamily: 'DM Sans, sans-serif', fontSize: '0.82rem', fontWeight: 600,
    cursor: 'pointer', transition: 'background 0.15s',
  });

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}
    >
      <div style={{ background: 'white', borderRadius: '16px', padding: '36px 32px', width: '100%', maxWidth: '500px', boxShadow: '0 32px 80px rgba(0,0,0,0.25)' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '1.4rem', fontWeight: 600, color: '#0E4037' }}>
            {mode === 'add' ? 'Добавить блюдо' : 'Редактировать блюдо'}
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.3rem', color: '#999' }}>✕</button>
        </div>

        {/* Language tabs */}
        <div style={{ display: 'flex', gap: '6px', marginBottom: '20px', background: '#f5f5f5', borderRadius: '8px', padding: '4px' }}>
          <button onClick={() => setLangTab('ru')} style={tabBtn('ru')}>🇷🇺 RU</button>
          <button onClick={() => setLangTab('uz')} style={tabBtn('uz')}>🇺🇿 UZ</button>
          <button onClick={() => setLangTab('en')} style={tabBtn('en')}>🇬🇧 EN</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Name */}
          <div>
            <label style={labelStyle}>
              {langTab === 'ru' ? 'Название (RU) *' : langTab === 'uz' ? 'Nomi (UZ)' : 'Name (EN)'}
            </label>
            <input
              value={langTab === 'ru' ? form.nameRu : langTab === 'uz' ? form.nameUz : form.nameEn}
              onChange={(e) => setForm(
                langTab === 'ru' ? { ...form, nameRu: e.target.value } :
                langTab === 'uz' ? { ...form, nameUz: e.target.value } :
                { ...form, nameEn: e.target.value }
              )}
              placeholder={langTab === 'ru' ? 'Самса с бараниной' : langTab === 'uz' ? "Qo'zilik samsa" : 'Lamb Samsa'}
              style={inputStyle}
            />
          </div>

          {/* Description */}
          <div>
            <label style={labelStyle}>
              {langTab === 'ru' ? 'Описание (RU)' : langTab === 'uz' ? 'Tavsif (UZ)' : 'Description (EN)'}
            </label>
            <textarea
              value={langTab === 'ru' ? form.descRu : langTab === 'uz' ? form.descUz : form.descEn}
              onChange={(e) => setForm(
                langTab === 'ru' ? { ...form, descRu: e.target.value } :
                langTab === 'uz' ? { ...form, descUz: e.target.value } :
                { ...form, descEn: e.target.value }
              )}
              placeholder={langTab === 'ru' ? 'Описание блюда...' : langTab === 'uz' ? 'Taom tavsifi...' : 'Dish description...'}
              rows={3}
              style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.5 }}
            />
          </div>

          {/* Price + Category */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Цена (сум) *</label>
              <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="28000" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Категория *</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} style={{ ...inputStyle, cursor: 'pointer' }}>
                {categories.map((c) => (<option key={c.id} value={c.id}>{c.name}</option>))}
              </select>
            </div>
          </div>

          {err && <div style={{ background: '#fff3f0', border: '1px solid #fcc', borderRadius: '8px', padding: '10px 14px', fontFamily: 'DM Sans, sans-serif', fontSize: '0.85rem', color: '#c0392b' }}>{err}</div>}

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '4px' }}>
            <button onClick={onClose} style={btnOutlineStyle}>Отмена</button>
            <button onClick={handleSave} disabled={saving} style={{ ...btnSaveStyle, opacity: saving ? 0.6 : 1 }}>
              {saving ? 'Сохраняем...' : 'Сохранить'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const labelStyle = {
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '0.75rem',
  fontWeight: 600,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: '#888',
  display: 'block',
  marginBottom: '6px',
};

const inputStyle = {
  width: '100%',
  background: '#f8f8f8',
  border: '1px solid #e8e8e8',
  borderRadius: '8px',
  padding: '11px 14px',
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '0.93rem',
  color: '#222',
  outline: 'none',
  boxSizing: 'border-box',
};

const btnOutlineStyle = {
  background: 'transparent',
  border: '1px solid #ddd',
  borderRadius: '8px',
  padding: '11px 24px',
  fontFamily: 'DM Sans, sans-serif',
  fontSize: '0.88rem',
  color: '#666',
  cursor: 'pointer',
};

const btnSaveStyle = {
  background: '#15594C',
  border: 'none',
  borderRadius: '8px',
  padding: '11px 28px',
  fontFamily: 'DM Sans, sans-serif',
  fontWeight: 600,
  fontSize: '0.88rem',
  color: 'white',
  cursor: 'pointer',
};

// ─── Delete Confirm ─────────────────────────────────────────────────────────
function DeleteConfirm({ dish, onClose, onConfirm }) {
  const [deleting, setDeleting] = useState(false);
  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}
    >
      <div style={{ background: 'white', borderRadius: '16px', padding: '32px', maxWidth: '380px', width: '100%', textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', marginBottom: '16px' }}>🗑</div>
        <h3 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '1.2rem', color: '#0E4037', marginBottom: '10px' }}>Удалить блюдо?</h3>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.9rem', color: '#777', marginBottom: '24px' }}>«{dish.name}» будет удалено из меню навсегда.</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button onClick={onClose} style={btnOutlineStyle}>Отмена</button>
          <button
            onClick={async () => { setDeleting(true); await onConfirm(); setDeleting(false); }}
            disabled={deleting}
            style={{ background: '#c0392b', border: 'none', borderRadius: '8px', padding: '11px 24px', fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: '0.88rem', color: 'white', cursor: 'pointer', opacity: deleting ? 0.6 : 1 }}
          >
            {deleting ? 'Удаляем...' : 'Удалить'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Dish Row ────────────────────────────────────────────────────────────────
function DishRow({ dish, isSpecial, onToggle, onEdit, onDelete }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        padding: '14px 20px',
        background: dish.active ? 'white' : '#fafafa',
        borderBottom: '1px solid #f0f0f0',
        opacity: dish.active ? 1 : 0.55,
        transition: 'opacity 0.2s',
      }}
    >
      {/* Active indicator dot */}
      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: dish.active ? '#15594C' : '#ddd', flexShrink: 0 }} />

      {/* Name + desc */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.95rem', fontWeight: 500, color: '#1a1a1a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {typeof dish.name === 'object' ? dish.name.ru : dish.name}
        </div>
        {dish.description && (
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.78rem', color: '#aaa', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {typeof dish.description === 'object' ? dish.description.ru : dish.description}
          </div>
        )}
      </div>

      {/* Price */}
      <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.9rem', fontWeight: 600, color: '#15594C', whiteSpace: 'nowrap', flexShrink: 0 }}>
        {fmt(dish.price)} сум
      </div>

      {/* Toggle */}
      <Toggle checked={dish.active} onChange={() => onToggle(dish.id, !dish.active)} />

      {/* Edit */}
      <button
        onClick={() => onEdit(dish)}
        title="Редактировать"
        style={{ background: '#f0f7f5', border: 'none', borderRadius: '6px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '0.85rem' }}
      >
        ✎
      </button>

      {/* Delete (not for specials) */}
      {!isSpecial && (
        <button
          onClick={() => onDelete(dish)}
          title="Удалить"
          style={{ background: '#fff0f0', border: 'none', borderRadius: '6px', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '0.8rem', color: '#c0392b' }}
        >
          ✕
        </button>
      )}
    </div>
  );
}

// ─── Main Dashboard ──────────────────────────────────────────────────────────
export default function DashboardClient() {
  const router = useRouter();

  const [menuData, setMenuData]         = useState(null);
  const [activeTab, setActiveTab]       = useState('');
  const [loading, setLoading]           = useState(true);
  const [modal, setModal]               = useState(null); // { mode: 'add'|'edit', dish: null|dish }
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast]               = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const fetchData = useCallback(async () => {
    const res = await fetch('/api/admin/dishes');
    if (res.status === 401) { router.push('/admin'); return; }
    const data = await res.json();
    setMenuData(data);
    if (!activeTab) setActiveTab(data.categories[0]?.id || 'specials');
    setLoading(false);
  }, [router, activeTab]);

  useEffect(() => { fetchData(); }, []); // eslint-disable-line

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin');
  }

  async function handleToggle(id, active) {
    // optimistic update
    setMenuData((prev) => {
      const next = { ...prev };
      const di = next.dishes.findIndex((d) => d.id === id);
      if (di !== -1) { next.dishes = [...next.dishes]; next.dishes[di] = { ...next.dishes[di], active }; }
      const si = next.dailySpecials.findIndex((d) => d.id === id);
      if (si !== -1) { next.dailySpecials = [...next.dailySpecials]; next.dailySpecials[si] = { ...next.dailySpecials[si], active }; }
      return next;
    });
    await fetch(`/api/admin/dishes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active }),
    });
    showToast(active ? 'Блюдо активировано ✓' : 'Блюдо скрыто');
  }

  async function handleSave(formData) {
    if (modal.mode === 'add') {
      const res = await fetch('/api/admin/dishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      if (result.ok) {
        setMenuData((prev) => ({ ...prev, dishes: [...prev.dishes, result.dish] }));
        setActiveTab(formData.category);
        showToast('Блюдо добавлено ✓');
        setModal(null);
      }
    } else {
      const id = modal.dish.id;
      await fetch(`/api/admin/dishes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      await fetchData();
      showToast('Изменения сохранены ✓');
      setModal(null);
    }
  }

  async function handleDelete(dish) {
    await fetch(`/api/admin/dishes/${dish.id}`, { method: 'DELETE' });
    setMenuData((prev) => ({ ...prev, dishes: prev.dishes.filter((d) => d.id !== dish.id) }));
    setDeleteTarget(null);
    showToast('Блюдо удалено');
  }

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#0E4037', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em' }}>Загрузка...</div>
      </div>
    );
  }

  const { categories, dishes, dailySpecials } = menuData;
  const allTabs = [...categories, { id: 'specials', name: '✦ Спецпредложения' }];

  const currentDishes = activeTab === 'specials'
    ? dailySpecials
    : dishes.filter((d) => d.category === activeTab);

  const activeCount = activeTab === 'specials'
    ? dailySpecials.filter((d) => d.active).length
    : dishes.filter((d) => d.category === activeTab && d.active).length;

  const totalDishes  = dishes.length;
  const activeDishes = dishes.filter((d) => d.active).length;

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f5', fontFamily: 'DM Sans, sans-serif' }}>

      {/* ── Header ── */}
      <header style={{ background: '#0E4037', padding: '0 24px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 12px rgba(0,0,0,0.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '1.5rem', fontWeight: 300, color: 'white', letterSpacing: '0.18em' }}>
            VŎ<span style={{ color: '#F79651' }}>H</span>AS
          </span>
          <span style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.15)' }} />
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>
            Панель управления
          </span>
        </div>
        <button
          onClick={handleLogout}
          style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '6px', padding: '7px 16px', color: 'rgba(255,255,255,0.7)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.8rem', cursor: 'pointer', letterSpacing: '0.05em' }}
        >
          Выйти
        </button>
      </header>

      {/* ── Stats bar ── */}
      <div style={{ background: '#15594C', padding: '12px 24px', display: 'flex', gap: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Всего блюд</span>
          <span style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '1.1rem', fontWeight: 600, color: 'white' }}>{totalDishes}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Активных</span>
          <span style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '1.1rem', fontWeight: 600, color: '#F79651' }}>{activeDishes}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Скрытых</span>
          <span style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '1.1rem', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>{totalDishes - activeDishes}</span>
        </div>
      </div>

      {/* ── Main content ── */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 16px' }}>

        {/* Category tabs */}
        <div
          style={{ display: 'flex', gap: '4px', marginBottom: '24px', overflowX: 'auto', paddingBottom: '4px' }}
          className="menu-tabs-container"
        >
          {allTabs.map((tab) => {
            const count = tab.id === 'specials'
              ? dailySpecials.length
              : dishes.filter((d) => d.category === tab.id).length;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '8px 18px',
                  borderRadius: '8px',
                  border: 'none',
                  background: isActive ? '#0E4037' : 'white',
                  color: isActive ? 'white' : '#555',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '0.85rem',
                  fontWeight: isActive ? 600 : 400,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'background 0.15s, color 0.15s',
                  boxShadow: isActive ? '0 2px 8px rgba(14,64,55,0.2)' : 'none',
                }}
              >
                {tab.name}
                <span style={{ marginLeft: '6px', fontSize: '0.75rem', opacity: 0.6 }}>({count})</span>
              </button>
            );
          })}
        </div>

        {/* Table header + Add button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div>
            <span style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '1.2rem', fontWeight: 600, color: '#0E4037' }}>
              {allTabs.find((t) => t.id === activeTab)?.name}
            </span>
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.82rem', color: '#aaa', marginLeft: '10px' }}>
              {activeCount} активных из {currentDishes.length}
            </span>
          </div>
          {activeTab !== 'specials' && (
            <button
              onClick={() => setModal({ mode: 'add', dish: null })}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#F79651', border: 'none', borderRadius: '8px', padding: '10px 18px', fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: '0.85rem', color: 'white', cursor: 'pointer', boxShadow: '0 2px 8px rgba(247,150,81,0.35)' }}
            >
              <span style={{ fontSize: '1rem', lineHeight: 1 }}>+</span> Добавить блюдо
            </button>
          )}
        </div>

        {/* Dish list */}
        <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
          {currentDishes.length === 0 ? (
            <div style={{ padding: '48px', textAlign: 'center', color: '#bbb', fontFamily: 'DM Sans, sans-serif', fontSize: '0.9rem' }}>
              В этой категории пока нет блюд
            </div>
          ) : (
            currentDishes.map((dish, i) => (
              <DishRow
                key={dish.id}
                dish={dish}
                isSpecial={activeTab === 'specials'}
                onToggle={handleToggle}
                onEdit={(d) => setModal({ mode: 'edit', dish: d })}
                onDelete={(d) => setDeleteTarget(d)}
              />
            ))
          )}
        </div>

        {/* Hint */}
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.75rem', color: '#bbb', textAlign: 'center', marginTop: '24px' }}>
          Изменения применяются мгновенно и сразу видны посетителям сайта
        </p>
      </div>

      {/* ── Modals ── */}
      {modal && (
        <Modal
          mode={modal.mode}
          dish={modal.dish}
          categories={categories}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
      {deleteTarget && (
        <DeleteConfirm
          dish={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={() => handleDelete(deleteTarget)}
        />
      )}

      {/* ── Toast ── */}
      {toast && (
        <div style={{ position: 'fixed', bottom: '28px', left: '50%', transform: 'translateX(-50%)', background: '#0E4037', color: 'white', fontFamily: 'DM Sans, sans-serif', fontSize: '0.88rem', fontWeight: 500, padding: '12px 24px', borderRadius: '100px', boxShadow: '0 8px 24px rgba(0,0,0,0.2)', zIndex: 2000, whiteSpace: 'nowrap' }}>
          {toast}
        </div>
      )}

      <style>{`
        .menu-tabs-container::-webkit-scrollbar { display: none; }
        .menu-tabs-container { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
