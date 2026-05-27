import type { NavigateFn } from '../types';
import { BrushDivider } from './primitives';

export function SiteFooter({ navigate }: { navigate: NavigateFn }) {
  return (
    <footer style={{
      borderTop: '3px solid var(--ink)',
      marginTop: 80,
      padding: '60px var(--margin) 30px',
      background: 'var(--paper-warm)',
      position: 'relative',
    }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} className="halftone" />
      <div style={{ maxWidth: 1440, margin: '0 auto', position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 40, marginBottom: 50 }} className="footer-grid">
          <div>
            <div className="t-display" style={{ fontSize: 40, lineHeight: 0.9 }}>
              FANCIFULL<br />ART<span style={{ color: 'var(--red)' }}>.</span>
            </div>
            <p className="t-body" style={{ marginTop: 14, fontSize: 14, maxWidth: 320, opacity: 0.78 }}>
              Original ink work, prints, and convention exclusives by Peter Melonas.
              Brushes and bristol since 2014.
            </p>
            <div style={{ marginTop: 18 }}>
              <span className="stamp" style={{ fontSize: 14 }}>STUDIO OPEN</span>
            </div>
          </div>

          <div>
            <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 14 }}>/ SHOP</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <li><button onClick={() => navigate('shop')} className="t-body footer-link">Prints</button></li>
              <li><button onClick={() => navigate('shop')} className="t-body footer-link">Originals</button></li>
              <li><button onClick={() => navigate('shop')} className="t-body footer-link">Convention Exclusives</button></li>
              <li><button onClick={() => navigate('shop')} className="t-body footer-link">Sketches</button></li>
            </ul>
          </div>

          <div>
            <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 14 }}>/ ABOUT</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <li><button onClick={() => navigate('about')} className="t-body footer-link">The Artist</button></li>
              <li><button onClick={() => navigate('conventions')} className="t-body footer-link">Conventions</button></li>
              <li><button onClick={() => navigate('contact')} className="t-body footer-link">Commissions</button></li>
            </ul>
          </div>

          <div>
            <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 14 }}>/ ELSEWHERE</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <li><a href="https://www.instagram.com/fancifullart" target="_blank" rel="noreferrer" className="t-body footer-link">Instagram</a></li>
              <li><a href="mailto:fancifullart@hotmail.com" className="t-body footer-link">Email</a></li>
            </ul>
          </div>
        </div>

        <div style={{ height: 8 }}><BrushDivider opacity={0.6} /></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 24, gap: 20, flexWrap: 'wrap' }}>
          <div className="t-mono-sm" style={{ opacity: 0.7 }}>
            © 2025 PETER MELONAS · ALL ART IS HAND-INKED OR DIRECTLY DERIVED FROM HAND-INKED ORIGINALS
          </div>
          <div className="t-hand" style={{ fontSize: 22, color: 'var(--red)', transform: 'rotate(-2deg)' }}>
            — thanks for stopping by ✎
          </div>
        </div>
      </div>

      <style>{`
        .footer-link { color: var(--ink); text-align: left; transition: color 0.15s; font-size: 15px; }
        .footer-link:hover { color: var(--red); text-decoration: underline; text-decoration-style: wavy; text-underline-offset: 4px; }
        @media (max-width: 800px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 30px !important; }
        }
      `}</style>
    </footer>
  );
}
