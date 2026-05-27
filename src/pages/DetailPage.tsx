import { useState } from 'react';
import type { Artwork, NavigateFn } from '../types';
import { ARTWORKS } from '../data/catalog';
import { PlaceholderArt, SketchFrame, Tape, Annotation } from '../components/primitives';
import { IconArrow } from '../components/icons';
import { ShopCard } from './ShopPage';

const TAG_COLORS: Record<string, string> = {
  'NEW PRINT': 'tag-red',
  'ORIGINAL': 'tag-ink',
  'CON EXCLUSIVE': 'tag-red',
  'LIMITED RUN': 'tag-blue',
  'SOLD': 'tag-sold',
  'RESTOCK': 'tag-blue',
  'PROCESS': 'tag-ink',
};

export function DetailPage({ artworkId, navigate, addToCart }: {
  artworkId: string | null;
  navigate: NavigateFn;
  addToCart: (art: Artwork, qty?: number) => void;
}) {
  const art = ARTWORKS.find(a => a.id === artworkId) ?? ARTWORKS[0];
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<'details' | 'shipping' | 'notes'>('details');
  const isSold = art.status === 'sold';
  const isInquire = art.category === 'original' || art.category === 'convention' || art.status === 'inquire';
  const related = ARTWORKS.filter(a => a.category === art.category && a.id !== art.id).slice(0, 3);

  function handleBuyNow() {
    if (art.squareUrl) {
      window.open(art.squareUrl, '_blank');
    } else {
      alert('Square checkout not configured yet — contact us at fancifullart@hotmail.com to purchase.');
    }
  }

  return (
    <div className="page-enter">
      <section style={{ padding: '30px var(--margin) 60px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          {/* Breadcrumb */}
          <div className="t-mono" style={{ marginBottom: 24, opacity: 0.7 }}>
            <button onClick={() => navigate('home')} style={{ color: 'inherit' }} className="crumb">HOME</button>
            <span style={{ margin: '0 8px' }}>/</span>
            <button onClick={() => navigate('shop')} style={{ color: 'inherit' }} className="crumb">SHOP</button>
            <span style={{ margin: '0 8px' }}>/</span>
            <span style={{ color: 'var(--red)' }}>{art.title.toUpperCase()}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 50 }} className="detail-spread">
            {/* Left: artwork */}
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, padding: '8px 12px', background: 'var(--ink)', color: 'var(--paper)' }}>
                <span className="t-mono-sm">FILE_{art.id.toUpperCase()}.TIFF</span>
                <span className="t-mono-sm">{art.year} · {art.medium}</span>
              </div>
              <div style={{ position: 'relative' }}>
                <Tape rotation={-7} top={-14} left={30} />
                <Tape rotation={9} top={-12} right={50} red />
                <SketchFrame thick blue shadow="ink">
                  <PlaceholderArt label={art.placeholder} aspect={art.aspect} style={{ minHeight: 580 }} imageSrc={art.imageSrc}>
                    <div className="halftone" style={{ position: 'absolute', inset: 0, opacity: 0.16, pointerEvents: 'none' }} />
                    {isSold && <div className="sold-overlay"><div className="sold-stamp">SOLD</div></div>}
                    <div style={{ position: 'absolute', top: 14, left: 14, zIndex: 5 }}>
                      <span className={`tag ${TAG_COLORS[art.tag] ?? ''}`}>{art.tag}</span>
                    </div>
                  </PlaceholderArt>
                </SketchFrame>
              </div>
              {/* Process thumbnails */}
              <div style={{ display: 'flex', gap: 14, marginTop: 30 }}>
                {(['PENCIL', 'INK', 'FLAT', 'FINAL'] as const).map((stage, i) => (
                  <div key={stage} style={{ flex: 1, position: 'relative', transform: `rotate(${(i - 1.5) * 0.8}deg)`, cursor: 'pointer' }}>
                    <SketchFrame>
                      <PlaceholderArt label={stage} aspect="1" style={{ minHeight: 90 }} />
                    </SketchFrame>
                    <div className="t-hand" style={{ textAlign: 'center', marginTop: 4, fontSize: 18, color: i === 3 ? 'var(--red)' : 'var(--ink)' }}>
                      {i + 1}. {stage.toLowerCase()}
                    </div>
                  </div>
                ))}
              </div>
              <Annotation rotate={-3} color="blue" style={{ marginTop: 16, fontSize: 22 }}>
                ↑ click any stage to see the full process scan
              </Annotation>
            </div>

            {/* Right: info + buy */}
            <div style={{ position: 'relative' }}>
              <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 8 }}>
                / / {art.category.toUpperCase()} · {art.edition.toUpperCase()}
              </div>
              <h1 className="t-display" style={{ fontSize: 'clamp(44px, 5.5vw, 70px)', margin: '0 0 14px', lineHeight: 0.92 }}>
                {art.title}
              </h1>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24, padding: '16px 0', borderTop: '2px solid var(--ink)', borderBottom: '1px dashed rgba(15,14,12,0.3)' }}>
                <SpecRow label="MEDIUM" value={art.medium} />
                <SpecRow label="DIMENSIONS" value={art.dimensions} />
                <SpecRow label="YEAR" value={String(art.year)} />
                <SpecRow label="EDITION" value={art.edition} />
              </div>

              {/* Tabs */}
              <div style={{ display: 'flex', gap: 0, marginBottom: 16, borderBottom: '2.5px solid var(--ink)' }}>
                {([
                  { id: 'details' as const, label: 'Description' },
                  { id: 'shipping' as const, label: 'Shipping' },
                  { id: 'notes' as const, label: 'Artist Notes' },
                ]).map(t => (
                  <button key={t.id} onClick={() => setTab(t.id)} className={`detail-tab ${tab === t.id ? 'active' : ''}`}>
                    {t.label}
                  </button>
                ))}
              </div>

              <div style={{ minHeight: 110, marginBottom: 28 }}>
                {tab === 'details' && <p className="t-body" style={{ fontSize: 16, lineHeight: 1.65, opacity: 0.9, margin: 0 }}>{art.description}</p>}
                {tab === 'shipping' && (
                  <ul className="t-body" style={{ paddingLeft: 18, lineHeight: 1.65, opacity: 0.9, margin: 0 }}>
                    <li>Ships flat in a rigid mailer (prints) or tube (originals over 14").</li>
                    <li>Domestic US: USPS Priority, 3–5 business days. International: 1–3 weeks.</li>
                    <li>All originals shipped insured. Tracking emailed when it leaves the studio.</li>
                  </ul>
                )}
                {tab === 'notes' && (
                  <p className="t-hand" style={{ fontSize: 22, lineHeight: 1.4, color: 'var(--ink)' }}>
                    {art.notes || '(no studio notes for this piece yet — ask me at a con!)'}
                  </p>
                )}
              </div>

              {/* Purchase box */}
              <div style={{ padding: 22, background: 'var(--paper-warm)', border: '2.5px solid var(--ink)', filter: 'url(#rough-edge-soft)', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
                  <div>
                    <div className="t-mono-sm" style={{ opacity: 0.7 }}>PRICE</div>
                    <div className="t-display" style={{ fontSize: 56, lineHeight: 1, color: isSold ? 'var(--ink)' : 'var(--red)' }}>
                      {isSold ? 'SOLD' : `$${art.price}`}
                    </div>
                  </div>
                  {!isSold && !isInquire && <QtyPicker qty={qty} setQty={setQty} />}
                </div>

                {isSold ? (
                  <button disabled className="btn-ink btn-outline" style={{ width: '100%', justifyContent: 'center', opacity: 0.55, cursor: 'not-allowed' }}>
                    This piece has found a home
                  </button>
                ) : isInquire ? (
                  <div>
                    <button onClick={() => navigate('contact', art.id)} className="btn-ink btn-red" style={{ width: '100%', justifyContent: 'center' }}>
                      Inquire to Purchase <IconArrow />
                    </button>
                    <div className="t-hand" style={{ fontSize: 18, marginTop: 10, color: 'var(--ink)', opacity: 0.85, textAlign: 'center' }}>
                      — originals are 1-of-1; reach out and I'll get back within 48 hrs.
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <button onClick={() => addToCart(art, qty)} className="btn-ink btn-red" style={{ width: '100%', justifyContent: 'center' }}>
                      Add to Bag <IconArrow />
                    </button>
                    <button onClick={handleBuyNow} className="btn-ink btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                      Buy now via Square
                    </button>
                  </div>
                )}

                <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px dashed rgba(15,14,12,0.3)', display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <span className="t-mono-sm" style={{ opacity: 0.75 }}>✓ SIGNED BY ARTIST</span>
                  <span className="t-mono-sm" style={{ opacity: 0.75 }}>✓ SHIPS IN 5 DAYS</span>
                  <span className="t-mono-sm" style={{ opacity: 0.75 }}>✓ COA INCLUDED</span>
                </div>
                <div style={{ position: 'absolute', bottom: -22, right: -14 }}>
                  <span className="stamp" style={{ background: 'var(--paper)' }}>{art.year}</span>
                </div>
              </div>

              <Annotation rotate={3} color="ink" style={{ marginTop: 30, fontSize: 22, maxWidth: 360 }}>
                ↑ all prints are pulled from my hand-inked originals. nothing here is AI-generated or stock.
              </Annotation>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div style={{ marginTop: 100 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24, paddingBottom: 16, borderBottom: '2.5px solid var(--ink)' }}>
                <div>
                  <div className="t-mono" style={{ color: 'var(--red)' }}>/ / MORE IN THE FOLIO</div>
                  <h2 className="t-display" style={{ fontSize: 44, margin: '8px 0 0' }}>Related work</h2>
                </div>
                <button onClick={() => navigate('shop')} className="t-mono" style={{ color: 'var(--red)', textDecoration: 'underline' }}>SEE ALL →</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="related-grid">
                {related.map((r, i) => (
                  <ShopCard key={r.id} art={r} index={i} navigate={navigate} addToCart={addToCart} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <style>{`
        .crumb:hover { color: var(--red) !important; }
        .detail-tab { padding: 10px 18px; font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink); opacity: 0.6; border-bottom: 3px solid transparent; margin-bottom: -2.5px; }
        .detail-tab.active { opacity: 1; border-bottom-color: var(--red); color: var(--red); }
        .detail-tab:hover { opacity: 0.85; }
        @media (max-width: 900px) {
          .detail-spread { grid-template-columns: 1fr !important; gap: 30px !important; }
          .related-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="t-mono-sm" style={{ color: 'var(--red)', marginBottom: 3 }}>{label}</div>
      <div className="t-body" style={{ fontSize: 15, fontWeight: 500 }}>{value}</div>
    </div>
  );
}

function QtyPicker({ qty, setQty }: { qty: number; setQty: (n: number) => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', border: '2px solid var(--ink)', filter: 'url(#rough-edge-soft)' }}>
      <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: 16, borderRight: '2px solid var(--ink)' }}>−</button>
      <span className="t-display" style={{ padding: '6px 16px', fontSize: 22, minWidth: 30, textAlign: 'center' }}>{qty}</span>
      <button onClick={() => setQty(qty + 1)} style={{ padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: 16, borderLeft: '2px solid var(--ink)' }}>+</button>
    </div>
  );
}
