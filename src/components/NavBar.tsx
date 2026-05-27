import type { NavigateFn, Page } from '../types';
import { IconCart } from './icons';

const NAV_LINKS: { id: Page; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'about', label: 'The Artist' },
  { id: 'conventions', label: 'Conventions' },
  { id: 'contact', label: 'Commissions' },
];

export function NavBar({ currentPage, navigate, cartCount, onOpenCart }: {
  currentPage: Page;
  navigate: NavigateFn;
  cartCount: number;
  onOpenCart: () => void;
}) {
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'var(--paper)',
      borderBottom: '2.5px solid var(--ink)',
      padding: '14px var(--margin)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: 1440, margin: '0 auto', gap: 24 }}>

        <button onClick={() => navigate('home')} style={{ textAlign: 'left', display: 'flex', alignItems: 'baseline', gap: 14 }}>
          <span className="t-display" style={{ fontSize: 30, color: 'var(--ink)', letterSpacing: '0.01em' }}>
            FANCIFULL<span style={{ color: 'var(--red)' }}>·</span>ART
          </span>
        </button>

        <nav style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {NAV_LINKS.map(l => (
            <button key={l.id}
                    className={`nav-link ${currentPage === l.id ? 'active' : ''}`}
                    onClick={() => navigate(l.id)}>
              {l.label}
            </button>
          ))}
          <button onClick={onOpenCart} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 14px', border: '2px solid var(--ink)',
            background: 'var(--paper)',
            filter: 'url(#rough-edge-soft)',
            position: 'relative',
          }}>
            <IconCart size={18} />
            <span className="t-mono" style={{ fontSize: 11 }}>BAG</span>
            {cartCount > 0 && (
              <span style={{
                position: 'absolute', top: -8, right: -8,
                background: 'var(--red)', color: 'var(--paper)',
                width: 22, height: 22, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700,
                border: '2px solid var(--ink)',
              }}>{cartCount}</span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
