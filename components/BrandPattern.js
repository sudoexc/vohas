// Refined minimal divider — replaces the circular pattern
export default function BrandPattern({ variant = 'divider' }) {
  if (variant === 'section') {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px 0',
          gap: '20px',
        }}
      >
        <div style={{ height: '1px', width: '120px', background: 'linear-gradient(90deg, transparent, rgba(229,93,69,0.35))' }} />
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="2.5" fill="#E55D45" opacity="0.5" />
          <circle cx="10" cy="10" r="6" stroke="#E55D45" strokeWidth="0.8" opacity="0.25" fill="none" />
        </svg>
        <div style={{ height: '1px', width: '120px', background: 'linear-gradient(90deg, rgba(229,93,69,0.35), transparent)' }} />
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', margin: '0' }} />
    );
  }

  // Default: thin centered line
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '16px 0' }}>
      <div style={{ height: '1px', width: '60px', background: 'rgba(229,93,69,0.3)' }} />
    </div>
  );
}
