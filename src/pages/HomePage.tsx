import type { Artwork, NavigateFn } from '../types';
import { ARTWORKS, CONVENTIONS } from '../data/catalog';
import { PlaceholderArt, SketchFrame, Tape, Pin, Annotation } from '../components/primitives';
import { IconArrow } from '../components/icons';

const TAG_COLORS: Record<string, string> = {
  'NEW PRINT': 'tag-red',
  'ORIGINAL': 'tag-ink',
  'CON EXCLUSIVE': 'tag-red',
  'LIMITED RUN': 'tag-blue',
  'SOLD': 'tag-sold',
};

export function HomePage({ navigate }: { navigate: NavigateFn; addToCart?: (art: Artwork) => void }) {
  const grid = ['original-02', 'print-03', 'exclusive-05', 'print-09'].map(id => ARTWORKS.find(a => a.id === id)!);
  const upcomingCons = CONVENTIONS.slice(0, 3);

  return (
    <div className="page-enter">
      {/* ===== HERO SPLASH ===== */}
      <section style={{ padding: '40px var(--margin) 60px', position: 'relative' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
            <div className="t-mono" style={{ color: 'var(--red)' }}>ISSUE №14 · SPRING '25 · COVER A</div>
            <div className="t-mono" style={{ opacity: 0.6 }}>FILE: SPLASH_PG_001.PSD</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.55fr 1fr', gap: 30, alignItems: 'stretch' }} className="hero-grid">
            {/* Splash artwork */}
            <div style={{ position: 'relative' }}>
              <Tape rotation={-8} top={-12} left={40} />
              <Tape rotation={12} top={-10} right={60} red />
              <SketchFrame thick blue shadow="ink">
                <PlaceholderArt label="HERO ARTWORK — RAIN ROOFTOP / FIGURE / NEON / 17×22" aspect="3/2" style={{ minHeight: 480 }}
                                imageSrc={ARTWORKS.find(a => a.id === 'splash-01')?.imageSrc}>
                  <div className="halftone" style={{ position: 'absolute', inset: 0, opacity: 0.18, pointerEvents: 'none' }} />
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    padding: '24px 28px',
                    background: 'linear-gradient(to top, rgba(15,14,12,0.92) 50%, transparent)',
                    color: 'var(--paper)',
                    display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20,
                  }}>
                    <div>
                      <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 8 }}>FEATURED RELEASE — VOL. 01</div>
                      <h1 className="t-display" style={{ fontSize: 'clamp(40px, 6vw, 92px)', margin: 0, color: 'var(--paper)', maxWidth: '11ch' }}>
                        Last Train Out of <span style={{ color: 'var(--red)' }}>Neon City</span>
                      </h1>
                    </div>
                    <span className="stamp" style={{ background: 'var(--paper)', flexShrink: 0 }}>NEW</span>
                  </div>
                </PlaceholderArt>
              </SketchFrame>
              <Annotation rotate={-3} color="ink" style={{ position: 'absolute', bottom: -52, left: 30, fontSize: 22 }}>
                ↑ pencil → ink → flats — three nights at SDCC
              </Annotation>
            </div>

            {/* Right column */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24, position: 'relative' }}>
              <div>
                <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 12 }}>/ / PETER MELONAS · INK + INSTINCT</div>
                <h2 className="t-display" style={{ fontSize: 'clamp(46px, 5.5vw, 78px)', margin: 0, lineHeight: 0.88 }}>
                  Originals,<br />
                  prints, &amp;<br />
                  <span style={{ color: 'var(--red)' }}>convention</span><br />
                  drops.
                </h2>
                <Annotation rotate={-2} color="blue" style={{ position: 'absolute', top: -10, right: -10, fontSize: 24, maxWidth: 140, textAlign: 'right' }}>
                  ↓ pinned this morning
                </Annotation>
              </div>

              <p className="t-body" style={{ fontSize: 17, lineHeight: 1.5, opacity: 0.88, maxWidth: 440 }}>
                I draw comic-style ink work — moody cities, working figures, the
                in-between moments. Prints ship direct from the studio. Originals
                are 1-of-1 and sometimes still wet.
              </p>

              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <button onClick={() => navigate('shop')} className="btn-ink btn-red">
                  Shop Prints <IconArrow />
                </button>
                <button onClick={() => navigate('contact')} className="btn-ink btn-outline">
                  Commission Inquiry
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 8 }}>
                <StatCard num="11+" label="Yrs Inking" />
                <StatCard num="3,200" label="Pieces Shipped" />
                <StatCard num="5" label="Cons '25" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONVENTION BANNER ===== */}
      <section style={{ position: 'relative', margin: '30px 0 60px' }}>
        <div style={{
          background: 'var(--ink)', color: 'var(--paper)',
          padding: '18px var(--margin)',
          borderTop: '3px solid var(--ink)', borderBottom: '3px solid var(--ink)',
          overflow: 'hidden', position: 'relative',
        }}>
          <div className="halftone-red" style={{ position: 'absolute', inset: 0, opacity: 0.15 }} />
          <div style={{ maxWidth: 1440, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap', position: 'relative' }}>
            <div className="t-mono" style={{ color: 'var(--red)', fontSize: 12 }}>◆ ON TOUR · '25 ◆</div>
            <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap', alignItems: 'baseline' }}>
              {upcomingCons.map(c => (
                <button key={c.id} onClick={() => navigate('conventions')} style={{ textAlign: 'left', color: 'var(--paper)' }} className="con-strip-link">
                  <span className="t-mono" style={{ color: 'var(--red)', marginRight: 8 }}>{c.dates.split(',')[0]}</span>
                  <span className="t-display" style={{ fontSize: 22 }}>{c.short}</span>
                  <span className="t-mono" style={{ marginLeft: 8, opacity: 0.6 }}>· {c.booth}</span>
                </button>
              ))}
            </div>
            <button onClick={() => navigate('conventions')} className="t-mono" style={{ color: 'var(--paper)', textDecoration: 'underline' }}>
              ALL DATES →
            </button>
          </div>
        </div>
      </section>

      {/* ===== FEATURED GRID ===== */}
      <section style={{ padding: '0 var(--margin)' }}>
        <div style={{ maxWidth: 1440, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 30, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div className="t-mono" style={{ color: 'var(--red)' }}>/ / 04 PINNED PIECES</div>
              <h2 className="t-display" style={{ fontSize: 'clamp(48px, 7vw, 84px)', margin: '8px 0 0' }}>Pinned to the wall</h2>
            </div>
            <button onClick={() => navigate('shop')} className="btn-ink btn-outline">
              See full shop <IconArrow />
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gridTemplateRows: 'auto auto', gap: 28, marginTop: 20 }} className="featured-grid">
            {grid.map((art, i) => (
              <FeaturedCard key={art.id} art={art} index={i} navigate={navigate} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== ARTIST NOTE ===== */}
      <section style={{ padding: '100px var(--margin) 60px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 40, alignItems: 'center' }} className="artist-note-grid">
            <div style={{ position: 'relative', padding: '20px 20px 50px', background: 'var(--paper)', border: '2px solid var(--ink)', boxShadow: '8px 8px 0 rgba(15,14,12,0.18)', transform: 'rotate(-2.5deg)' }}>
              <Tape rotation={-10} top={-14} left={20} />
              <PlaceholderArt label="ARTIST PHOTO / STUDIO" aspect="3/4" style={{ minHeight: 280 }} />
              <div className="t-hand" style={{ position: 'absolute', bottom: 10, left: 0, right: 0, textAlign: 'center', fontSize: 24 }}>
                — at the drawing board, '24
              </div>
            </div>
            <div style={{ position: 'relative' }}>
              <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 10 }}>/ / FROM THE STUDIO</div>
              <h3 className="t-display" style={{ fontSize: 'clamp(36px, 4.5vw, 58px)', margin: '0 0 24px', lineHeight: 0.95 }}>
                I leave the<br /><span style={{ color: 'var(--red)' }}>blue lines in</span> on purpose.
              </h3>
              <p className="t-body" style={{ fontSize: 17, lineHeight: 1.65, opacity: 0.9, maxWidth: 540 }}>
                Every print I sell starts as a brush, a bottle of india ink, and a sheet of bristol that's already been
                scribbled on twice. The under-drawing is half the work. If you buy a piece from me,
                you'll see the journey — pencil ghosts, scratched-out panels, the moment a face finally landed.
              </p>
              <p className="t-body" style={{ fontSize: 17, lineHeight: 1.65, opacity: 0.9, marginTop: 16, maxWidth: 540 }}>
                Studio's in Seattle. I take five commissions a month and run from one con to the next.
                <span className="marker-red"> Originals usually go before they hit the site</span> — sign up for the list if you want first look.
              </p>
              <div style={{ marginTop: 28, display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
                <button onClick={() => navigate('about')} className="btn-ink btn-outline">Read full bio</button>
                <div className="t-hand" style={{ fontSize: 26, color: 'var(--red)', transform: 'rotate(-3deg)' }}>— Peter ✎</div>
              </div>
              <Annotation rotate={4} color="blue" style={{ position: 'absolute', right: -30, top: -10, fontSize: 22, maxWidth: 150 }}>
                process &gt; polish
              </Annotation>
            </div>
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section style={{ padding: '20px var(--margin) 40px' }}>
        <div style={{ maxWidth: 980, margin: '0 auto' }}>
          <SketchFrame thick shadow="red" style={{ padding: '40px 36px', background: 'var(--paper-warm)', position: 'relative', overflow: 'hidden' }}>
            <div className="halftone" style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} />
            <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 30, alignItems: 'center' }} className="newsletter-grid">
              <div>
                <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 8 }}>/ / FIRST-DIBS LIST</div>
                <h3 className="t-display" style={{ fontSize: 'clamp(34px, 4vw, 52px)', margin: 0, lineHeight: 0.95 }}>
                  Get drops before the cons.
                </h3>
                <p className="t-body" style={{ marginTop: 12, fontSize: 16, opacity: 0.85, maxWidth: 480 }}>
                  Roughly two emails a month — new prints, original art releases, the occasional process gif. No spam, no tracking pixels.
                </p>
              </div>
              <form onSubmit={e => { e.preventDefault(); const input = (e.currentTarget.elements.namedItem('email') as HTMLInputElement); if (input?.value) { alert('Thanks! We\'ll be in touch.'); input.value = ''; } }}
                    style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <input className="field-input" type="email" name="email" placeholder="you@studio.com" required />
                <button type="submit" className="btn-ink btn-red" style={{ justifyContent: 'center' }}>
                  Sign me up <IconArrow />
                </button>
              </form>
            </div>
          </SketchFrame>
        </div>
      </section>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .featured-grid { grid-template-columns: 1fr 1fr !important; }
          .artist-note-grid { grid-template-columns: 1fr !important; }
          .newsletter-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .featured-grid { grid-template-columns: 1fr !important; }
        }
        .con-strip-link:hover .t-display { color: var(--red); transition: color .15s; }
      `}</style>
    </div>
  );
}

function StatCard({ num, label }: { num: string; label: string }) {
  return (
    <div style={{ padding: '10px 12px', border: '1.8px solid var(--ink)', filter: 'url(#rough-edge-soft)', background: 'var(--paper)' }}>
      <div className="t-display" style={{ fontSize: 26, lineHeight: 1, color: 'var(--red)' }}>{num}</div>
      <div className="t-mono-sm" style={{ marginTop: 4, opacity: 0.75 }}>{label}</div>
    </div>
  );
}

function FeaturedCard({ art, index, navigate }: { art: Artwork; index: number; navigate: NavigateFn; addToCart?: (art: Artwork) => void }) {
  const featured = index === 0;
  const rotations = [-1.2, 1.5, -0.8, 1.2];
  return (
    <div onClick={() => navigate('detail', art.id)} className="shop-card"
         style={{ gridRow: featured ? 'span 2' : 'auto', cursor: 'pointer', position: 'relative', transform: `rotate(${rotations[index]}deg)` }}>
      <Pin top={-8} left="50%" color={index % 2 ? 'red' : 'ink'} />
      <SketchFrame thick={featured} blue={index === 1 || index === 3}>
        <PlaceholderArt label={art.placeholder} aspect={featured ? '4/5' : '1'} style={featured ? { minHeight: 540 } : { minHeight: 220 }} imageSrc={art.imageSrc} />
        <div style={{ padding: '14px 16px', borderTop: '2px solid var(--ink)', background: 'var(--paper)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
            <h4 className="t-display" style={{ fontSize: featured ? 28 : 20, margin: 0, lineHeight: 1 }}>{art.title}</h4>
            <span className="t-mono" style={{ fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap' }}>${art.price}</span>
          </div>
          <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className={`tag ${TAG_COLORS[art.tag] ?? ''}`}>{art.tag}</span>
            <span className="t-mono-sm" style={{ opacity: 0.6 }}>{art.medium}</span>
          </div>
        </div>
      </SketchFrame>
    </div>
  );
}
