// App UI kit components — Cafe Olé
// Uses IOSDevice / IOSStatusBar from ios-frame.jsx
// Brand tokens come from colors_and_type.css

const CREAM = '#F5EBD8';
const SAND = '#E8DCC4';
const SAND_DEEP = '#D9C9AA';
const ESPRESSO = '#2B1D14';
const MYCELIUM = '#6B4A2B';
const TERRACOTTA = '#C75A3C';
const TERRACOTTA_DEEP = '#A8472D';
const SUNBLEACHED = '#E8A04A';
const MOSS = '#6B7A4A';
const OCEAN = '#5A7A8C';

const appStyles = {
  screen: { width: '100%', height: '100%', background: CREAM, fontFamily: "'Sofia Sans', system-ui", color: ESPRESSO, display: 'flex', flexDirection: 'column' },
  display: { fontFamily: "'Caprasimo', serif", letterSpacing: '-0.01em' },
  kicker: { fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: MYCELIUM },
};

// ------- Top bar (brand) -------
function AppTopBar({ showBack = false, title, onBack }) {
  return (
    <div style={{ paddingTop: 54, padding: '54px 20px 12px', display: 'flex', alignItems: 'center', gap: 12, background: CREAM }}>
      {showBack && (
        <button onClick={onBack} style={{ width: 36, height: 36, borderRadius: 999, border: 0, background: SAND, color: ESPRESSO, cursor: 'pointer', fontSize: 20, lineHeight: 1, padding: 0 }}>‹</button>
      )}
      {!title && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: 999, background: TERRACOTTA }} />
          <div style={{ ...appStyles.display, fontSize: 22 }}>Cafe Olé</div>
        </div>
      )}
      {title && <div style={{ ...appStyles.display, fontSize: 22 }}>{title}</div>}
      <div style={{ flex: 1 }} />
      <div style={{ width: 36, height: 36, borderRadius: 999, background: SAND, display: 'flex', alignItems: 'center', justifyContent: 'center', color: ESPRESSO, fontWeight: 700 }}>S</div>
    </div>
  );
}

// ------- Greeting hero card -------
function GreetingCard({ onOrder }) {
  return (
    <div style={{ margin: '6px 20px 18px', padding: 24, borderRadius: 24, background: ESPRESSO, color: CREAM, position: 'relative', overflow: 'hidden' }}>
      <div style={{ ...appStyles.kicker, color: SUNBLEACHED }}>Good morning, Sam</div>
      <div style={{ ...appStyles.display, fontSize: 30, lineHeight: 1.05, marginTop: 8, color: CREAM }}>
        Your usual, with an <span style={{ color: SUNBLEACHED }}>extra half-shot?</span>
      </div>
      <button onClick={onOrder} style={{ marginTop: 18, padding: '12px 20px', borderRadius: 999, border: 0, background: TERRACOTTA, color: '#FBF6EB', fontFamily: 'inherit', fontWeight: 600, fontSize: 15, cursor: 'pointer' }}>Order it now →</button>
      {/* decorative cup */}
      <svg width="90" height="90" viewBox="0 0 90 90" style={{ position: 'absolute', right: -10, bottom: -14, opacity: 0.18 }}>
        <path d="M 20 30 L 64 30 L 60 72 C 60 78 55 82 50 82 L 30 82 C 25 82 20 78 20 72 Z" fill="none" stroke={CREAM} strokeWidth="2.5"/>
        <path d="M 64 40 C 76 40 76 60 64 62" fill="none" stroke={CREAM} strokeWidth="2.5"/>
      </svg>
    </div>
  );
}

// ------- Category chips -------
function CategoryChips({ cat, setCat }) {
  const cats = ['Mushroom', 'Classic', 'Cold', 'Pastry'];
  return (
    <div style={{ display: 'flex', gap: 8, padding: '0 20px 14px', overflowX: 'auto' }}>
      {cats.map(c => (
        <button key={c} onClick={() => setCat(c)} style={{
          padding: '8px 14px', borderRadius: 999, border: 0, cursor: 'pointer',
          fontFamily: 'inherit', fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap',
          background: cat === c ? ESPRESSO : SAND,
          color: cat === c ? CREAM : ESPRESSO,
        }}>{c}</button>
      ))}
    </div>
  );
}

// ------- Menu item row -------
function MenuItem({ item, onTap }) {
  return (
    <button onClick={() => onTap(item)} style={{
      display: 'flex', gap: 14, width: 'calc(100% - 40px)', margin: '0 20px 12px',
      padding: 14, borderRadius: 20, background: SAND, border: 0, cursor: 'pointer',
      alignItems: 'center', fontFamily: 'inherit', textAlign: 'left',
    }}>
      <div style={{ width: 68, height: 68, borderRadius: 14, background: item.grad, flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ ...appStyles.display, fontSize: 18, color: ESPRESSO, lineHeight: 1.15 }}>{item.name}</div>
        <div style={{ fontSize: 13, color: MYCELIUM, marginTop: 2, lineHeight: 1.4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.desc}</div>
        <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
          {item.tags.map(t => (
            <span key={t} style={{ background: '#DDE3CC', color: MOSS, padding: '2px 8px', borderRadius: 999, fontSize: 10, fontWeight: 700 }}>{t}</span>
          ))}
        </div>
      </div>
      <div style={{ ...appStyles.display, fontSize: 18, color: ESPRESSO }}>{item.price}</div>
    </button>
  );
}

// ------- Bottom tab bar -------
function TabBar({ tab, setTab }) {
  const tabs = [
    { k: 'home', l: 'Order', i: 'M 4 10 L 12 4 L 20 10 V 20 H 4 Z' },
    { k: 'club', l: 'Cap Club', i: 'M 12 3 L 14 9 H 20 L 15 13 L 17 19 L 12 15 L 7 19 L 9 13 L 4 9 H 10 Z' },
    { k: 'past', l: 'Past', i: 'M 4 6 H 20 M 4 12 H 20 M 4 18 H 14' },
    { k: 'acct', l: 'Account', i: 'M 12 12 A 4 4 0 1 0 12 4 A 4 4 0 0 0 12 12 M 5 21 C 5 16 8.5 14 12 14 C 15.5 14 19 16 19 21' },
  ];
  return (
    <div style={{ display: 'flex', background: CREAM, borderTop: '1px solid rgba(43,29,20,0.12)', padding: '8px 4px 28px', justifyContent: 'space-around' }}>
      {tabs.map(t => {
        const active = tab === t.k;
        return (
          <button key={t.k} onClick={() => setTab(t.k)} style={{
            flex: 1, background: 'transparent', border: 0, cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            color: active ? TERRACOTTA : MYCELIUM, padding: '6px 0', fontFamily: 'inherit',
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d={t.i}/>
            </svg>
            <span style={{ fontSize: 11, fontWeight: 600 }}>{t.l}</span>
          </button>
        );
      })}
    </div>
  );
}

// ------- Floating cart FAB -------
function CartFab({ count, onOpen }) {
  if (!count) return null;
  return (
    <button onClick={onOpen} style={{
      position: 'absolute', bottom: 92, left: 20, right: 20, height: 56, borderRadius: 999,
      border: 0, cursor: 'pointer', background: TERRACOTTA, color: '#FBF6EB',
      display: 'flex', alignItems: 'center', padding: '0 20px', gap: 10,
      boxShadow: '0 2px 4px rgba(43,29,20,.08), 0 16px 40px rgba(43,29,20,.2)',
      fontFamily: 'inherit', fontSize: 16, fontWeight: 600,
    }}>
      <span style={{ background: 'rgba(255,255,255,0.25)', padding: '2px 9px', borderRadius: 999, fontSize: 13 }}>{count}</span>
      <span>View cart</span>
      <span style={{ flex: 1 }} />
      <span>→</span>
    </button>
  );
}

// ------- Loyalty punch card -------
function CapClubCard() {
  const punches = Array.from({ length: 10 }, (_, i) => i < 6);
  return (
    <div style={{ margin: '0 20px 18px', padding: 22, borderRadius: 24, background: SAND, border: `1.5px dashed ${MYCELIUM}` }}>
      <div style={appStyles.kicker}>Cap Club</div>
      <div style={{ ...appStyles.display, fontSize: 26, marginTop: 6, lineHeight: 1.1 }}>4 more caps<br/>till one's on us.</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8, marginTop: 18 }}>
        {punches.map((p, i) => (
          <div key={i} style={{
            aspectRatio: '1', borderRadius: 999,
            background: p ? TERRACOTTA : 'transparent',
            border: p ? 0 : `1.5px solid ${MYCELIUM}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: CREAM, fontSize: 14, fontFamily: "'Caprasimo', serif",
          }}>{p ? '★' : ''}</div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, {
  AppTopBar, GreetingCard, CategoryChips, MenuItem, TabBar, CartFab, CapClubCard,
  CREAM, SAND, SAND_DEEP, ESPRESSO, MYCELIUM, TERRACOTTA, TERRACOTTA_DEEP, SUNBLEACHED, MOSS, OCEAN,
  appStyles,
});
