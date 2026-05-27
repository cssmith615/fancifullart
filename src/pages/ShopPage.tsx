import { useState, useMemo } from 'react';
import type { Artwork, NavigateFn } from '../types';
import { ARTWORKS } from '../data/catalog';
import { PlaceholderArt, SketchFrame, Pin, Annotation } from '../components/primitives';
import { IconArrow } from '../components/icons';
import { PageHeader } from '../components/primitives';

const TAG_COLORS: Record<string, string> = {
  'NEW PRINT': 'tag-red',
  'ORIGINAL': 'tag-ink',
  'CON EXCLUSIVE': 'tag-red',
  'LIMITED RUN': 'tag-blue',
  'SOLD': 'tag-sold',
  'RESTOCK': 'tag-blue',
  'PROCESS': 'tag-ink',
};

export function ShopPage({ navigate, addToCart }: { navigate: NavigateFn; addToCart: (art: Artwork) => void }) {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [view, setView] = useState<'grid' | 'board'>('grid');

  const filters = [
    { id: 'all', label: 'All Work', count: ARTWORKS.length },
    { id: 'print', label: 'Prints', count: ARTWORKS.filter(a => a.category === 'print').length },
    { id: 'original', label: 'Originals', count: ARTWORKS.filter(a => a.category === 'original').length },
    { id: 'convention', label: 'Con Exclusives', count: ARTWORKS.filter(a => a.category === 'convention').length },
    { id: 'sketch', label: 'Sketches', count: ARTWORKS.filter(a => a.category === 'sketch').length },
    { id: 'sold', label: 'Sold Work', count: ARTWORKS.filter(a => a.status === 'sold').length },
  ];

  const filtered = useMemo(() => {
    let list = ARTWORKS.slice();
    if (filter === 'sold') list = list.filter(a => a.status === 'sold');
    else if (filter !== 'all') list = list.filter(a => a.category === filter);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'newest') list.sort((a, b) => b.year - a.year);
    return list;
  }, [filter, sort]);

  return (
    <div className="page-enter">
      <section style={{ padding: '50px var(--margin) 30px' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto', position: 'relative' }}>
          <PageHeader
            eyebrow="SHOP · PRINTS · ORIGINALS · CON EXCLUSIVES"
            title={<>The Print<br />Wall.</>}
            subtitle="The artist alley table, online. Prints ship from Seattle within 5 business days. Originals are 1-of-1 — they only leave the studio once."
            annotation={<>buy direct.<br />no markup.</>}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginTop: 40, marginBottom: 30, paddingBottom: 20, borderBottom: '2.5px solid var(--ink)' }}>
            <div className="t-mono" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ color: 'var(--red)' }}>◆</span>
              SHOWING {filtered.length} {filter !== 'all' ? filters.find(f => f.id === filter)!.label.toUpperCase() : 'PIECES'}
            </div>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span className="t-mono-sm" style={{ opacity: 0.7 }}>SORT</span>
                <select className="field-input" style={{ padding: '6px 30px 6px 10px', fontSize: 13, fontFamily: 'var(--font-mono)' }}
                        value={sort} onChange={e => setSort(e.target.value)}>
                  <option value="newest">Newest first</option>
                  <option value="price-asc">Price ↑</option>
                  <option value="price-desc">Price ↓</option>
                </select>
              </label>
              <div style={{ display: 'flex', border: '2px solid var(--ink)', filter: 'url(#rough-edge-soft)' }}>
                <button onClick={() => setView('grid')} className="t-mono-sm" style={{ padding: '8px 12px', background: view === 'grid' ? 'var(--ink)' : 'transparent', color: view === 'grid' ? 'var(--paper)' : 'var(--ink)' }}>GRID</button>
                <button onClick={() => setView('board')} className="t-mono-sm" style={{ padding: '8px 12px', background: view === 'board' ? 'var(--ink)' : 'transparent', color: view === 'board' ? 'var(--paper)' : 'var(--ink)', borderLeft: '2px solid var(--ink)' }}>BOARD</button>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '230px 1fr', gap: 40 }} className="shop-body">
            {/* Sidebar */}
            <aside>
              <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 16 }}>/ / FILTER</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {filters.map(f => (
                  <button key={f.id} onClick={() => setFilter(f.id)} className={`filter-btn ${filter === f.id ? 'active' : ''}`}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="checkbox" />
                      <span className="t-display" style={{ fontSize: 22, lineHeight: 1 }}>{f.label}</span>
                    </span>
                    <span className="t-mono-sm" style={{ opacity: 0.6 }}>{String(f.count).padStart(2, '0')}</span>
                  </button>
                ))}
              </div>
              <Annotation rotate={-4} color="blue" style={{ marginTop: 30, fontSize: 22 }}>
                ↑ click to filter<br />the print wall
              </Annotation>
              <SketchFrame style={{ marginTop: 36, padding: 18, background: 'var(--paper-warm)' }}>
                <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 6 }}>/ HOW IT WORKS</div>
                <p className="t-body" style={{ fontSize: 13, lineHeight: 1.5, opacity: 0.85, margin: 0 }}>
                  <strong>Prints</strong> → buy direct via Square.<br />
                  <strong>Originals + Con</strong> → inquire to purchase.<br />
                  <strong>Sketches</strong> → first come, first served.
                </p>
              </SketchFrame>
            </aside>

            {/* Grid */}
            <div>
              {filtered.length === 0 ? (
                <div style={{ padding: 80, textAlign: 'center' }}>
                  <PlaceholderArt label="NOTHING HERE YET" aspect="3/2" style={{ maxWidth: 360, margin: '0 auto' }} />
                  <p className="t-hand" style={{ fontSize: 28, marginTop: 20, color: 'var(--ink)' }}>nothing in this category — try another tab</p>
                </div>
              ) : view === 'grid' ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 32 }}>
                  {filtered.map((art, i) => (
                    <ShopCard key={art.id} art={art} index={i} navigate={navigate} addToCart={addToCart} />
                  ))}
                </div>
              ) : (
                <BoardLayout pieces={filtered} navigate={navigate} addToCart={addToCart} />
              )}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .filter-btn {
          display: flex; justify-content: space-between; align-items: center;
          padding: 8px 4px; border-bottom: 1px dashed rgba(15,14,12,0.3);
          text-align: left; color: var(--ink); transition: color 0.15s;
        }
        .filter-btn .checkbox {
          width: 16px; height: 16px; border: 1.8px solid var(--ink);
          display: inline-block; filter: url(#rough-edge-soft); flex-shrink: 0;
        }
        .filter-btn.active { color: var(--red); }
        .filter-btn.active .checkbox { background: var(--red); position: relative; }
        .filter-btn.active .checkbox::after {
          content: '✓'; color: var(--paper); font-size: 14px;
          position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-weight: 700;
        }
        .filter-btn:hover { color: var(--red); }
        @media (max-width: 800px) {
          .shop-body { grid-template-columns: 1fr !important; gap: 30px !important; }
        }
      `}</style>
    </div>
  );
}

export function ShopCard({ art, index, navigate, addToCart }: {
  art: Artwork;
  index: number;
  navigate: NavigateFn;
  addToCart: (art: Artwork) => void;
}) {
  const rotation = ((index * 13) % 7 - 3) * 0.5;
  const isSold = art.status === 'sold';

  return (
    <div className="shop-card" style={{ transform: `rotate(${rotation}deg)`, position: 'relative', cursor: 'pointer' }}
         onClick={() => navigate('detail', art.id)}>
      <Pin top={-8} left="50%" color={index % 3 === 0 ? 'red' : index % 3 === 1 ? 'ink' : 'blue'} />
      <SketchFrame thick blue={index % 2 === 0}>
        <div style={{ position: 'relative' }}>
          <PlaceholderArt label={art.placeholder} aspect={art.aspect} style={{ minHeight: 240 }} imageSrc={art.imageSrc}>
            <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 5 }}>
              <span className={`tag ${TAG_COLORS[art.tag] ?? ''}`}>{art.tag}</span>
            </div>
          </PlaceholderArt>
          {isSold && <div className="sold-overlay"><div className="sold-stamp">SOLD</div></div>}
        </div>
        <div style={{ padding: '14px 16px', borderTop: '2px solid var(--ink)', background: 'var(--paper)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
            <h4 className="t-display" style={{ fontSize: 22, margin: 0, lineHeight: 1 }}>{art.title}</h4>
            <span className="t-mono" style={{ fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap' }}>
              {isSold ? '—' : `$${art.price}`}
            </span>
          </div>
          <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="t-mono-sm" style={{ opacity: 0.7 }}>{art.medium}</span>
            <span className="t-mono-sm" style={{ opacity: 0.55 }}>{art.dimensions}</span>
          </div>
          <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            {!isSold && art.category === 'print' && (
              <button onClick={e => { e.stopPropagation(); addToCart(art); }} className="btn-ink btn-red btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
                Add to Bag
              </button>
            )}
            {!isSold && (art.category === 'original' || art.category === 'convention') && (
              <button onClick={e => { e.stopPropagation(); navigate('contact', art.id); }} className="btn-ink btn-outline btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
                Inquire →
              </button>
            )}
            {!isSold && art.category === 'sketch' && (
              <button onClick={e => { e.stopPropagation(); addToCart(art); }} className="btn-ink btn-red btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
                Reserve →
              </button>
            )}
            {isSold && (
              <span className="btn-ink btn-outline btn-sm" style={{ flex: 1, justifyContent: 'center', opacity: 0.5, pointerEvents: 'none' }}>
                No longer available
              </span>
            )}
            <button onClick={e => { e.stopPropagation(); navigate('detail', art.id); }} className="btn-ink btn-outline btn-sm" style={{ padding: '8px 10px' }}>
              <IconArrow size={16} />
            </button>
          </div>
        </div>
      </SketchFrame>
    </div>
  );
}

function BoardLayout({ pieces, navigate }: { pieces: Artwork[]; navigate: NavigateFn; addToCart?: (art: Artwork) => void }) {
  const sizes = [
    { c: 'span 5', r: 'span 4' },
    { c: 'span 3', r: 'span 3' },
    { c: 'span 4', r: 'span 3' },
    { c: 'span 3', r: 'span 4' },
    { c: 'span 4', r: 'span 4' },
    { c: 'span 5', r: 'span 3' },
  ];
  return (
    <div style={{ position: 'relative', minHeight: 800, padding: '20px 0' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gridAutoRows: '100px', gap: 18 }}>
        {pieces.map((art, i) => {
          const s = sizes[i % sizes.length];
          const rot = ((i * 17) % 9 - 4) * 0.6;
          return (
            <div key={art.id} style={{ gridColumn: s.c, gridRow: s.r, position: 'relative', transform: `rotate(${rot}deg)`, cursor: 'pointer' }}
                 onClick={() => navigate('detail', art.id)}>
              <Pin top={-7} left="20%" color={i % 2 ? 'red' : 'ink'} />
              <Pin top={-7} left="80%" color={i % 2 ? 'ink' : 'blue'} />
              <SketchFrame thick style={{ height: '100%' }}>
                <PlaceholderArt label={art.placeholder} style={{ height: '100%', minHeight: 0 }} imageSrc={art.imageSrc}>
                  {art.status === 'sold' && <div className="sold-overlay"><div className="sold-stamp">SOLD</div></div>}
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 8, background: 'rgba(245,240,225,0.92)', borderTop: '1.5px solid var(--ink)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                      <span className="t-display" style={{ fontSize: 16 }}>{art.title}</span>
                      <span className="t-mono" style={{ fontSize: 11 }}>{art.status === 'sold' ? '—' : `$${art.price}`}</span>
                    </div>
                  </div>
                </PlaceholderArt>
              </SketchFrame>
            </div>
          );
        })}
      </div>
    </div>
  );
}
