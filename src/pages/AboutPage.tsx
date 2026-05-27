import type { NavigateFn } from '../types';
import { PlaceholderArt, SketchFrame, Tape, Pin, Annotation } from '../components/primitives';
import { IconArrow } from '../components/icons';

export function AboutPage({ navigate }: { navigate: NavigateFn }) {
  return (
    <div className="page-enter">
      <section style={{ padding: '60px var(--margin) 60px' }}>
        <div style={{ maxWidth: 1300, margin: '0 auto' }}>

          {/* Hero */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 60, alignItems: 'start' }} className="about-hero">
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'relative', padding: '22px 22px 60px', background: 'var(--paper)', border: '2px solid var(--ink)', boxShadow: '10px 10px 0 var(--ink)', transform: 'rotate(-2deg)' }}>
                <Tape rotation={-8} top={-16} left={50} />
                <Tape rotation={6} top={-14} right={40} red />
                <PlaceholderArt label="PETER MELONAS / STUDIO PORTRAIT" aspect="4/5" style={{ minHeight: 420 }} />
                <div className="t-hand" style={{ position: 'absolute', bottom: 18, left: 0, right: 0, textAlign: 'center', fontSize: 26 }}>
                  — Peter, drawing board no. 4 ✎
                </div>
              </div>
              <SketchFrame thick style={{ marginTop: 40, padding: 20, background: 'var(--paper-warm)', transform: 'rotate(1.2deg)' }}>
                <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 12 }}>/ THE STATS</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <div className="t-display" style={{ fontSize: 36, lineHeight: 1, color: 'var(--red)' }}>2014</div>
                    <div className="t-mono-sm" style={{ marginTop: 4, opacity: 0.75 }}>FIRST TABLE</div>
                  </div>
                  <div>
                    <div className="t-display" style={{ fontSize: 36, lineHeight: 1 }}>40+</div>
                    <div className="t-mono-sm" style={{ marginTop: 4, opacity: 0.75 }}>CONVENTIONS</div>
                  </div>
                  <div>
                    <div className="t-display" style={{ fontSize: 36, lineHeight: 1 }}>3,200+</div>
                    <div className="t-mono-sm" style={{ marginTop: 4, opacity: 0.75 }}>PIECES SOLD</div>
                  </div>
                  <div>
                    <div className="t-display" style={{ fontSize: 36, lineHeight: 1, color: 'var(--red)' }}>5</div>
                    <div className="t-mono-sm" style={{ marginTop: 4, opacity: 0.75 }}>CONS '25</div>
                  </div>
                </div>
              </SketchFrame>
            </div>

            <div style={{ position: 'relative' }}>
              <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 12 }}>/ / ARTIST BIO — PG. 01</div>
              <h1 className="t-display" style={{ fontSize: 'clamp(48px, 7vw, 96px)', margin: 0, lineHeight: 0.88 }}>
                Peter<br />Melonas<span style={{ color: 'var(--red)' }}>.</span>
              </h1>
              <div className="t-hand" style={{ fontSize: 32, color: 'var(--red)', marginTop: 6, transform: 'rotate(-2deg)', display: 'inline-block' }}>
                comic-style illustrator, Seattle —
              </div>
              <div style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p className="t-body" style={{ fontSize: 17, lineHeight: 1.7, opacity: 0.9 }}>
                  I'm an illustrator working out of a basement studio in Seattle. My work
                  lives in the space between pencil thumbnails and finished comic pages —
                  I'm interested in the <span className="marker-red">moments before a story happens</span>,
                  the quiet beats, the city at 3 a.m. when nobody's looking.
                </p>
                <p className="t-body" style={{ fontSize: 17, lineHeight: 1.7, opacity: 0.9 }}>
                  Trained at SVA, then spent a decade backgrounding for short-run indie
                  comics before going full-time on personal work in 2021. I'm self-published
                  through Fancifull, my own imprint, and I tour convention circuits all summer.
                </p>
                <p className="t-body" style={{ fontSize: 17, lineHeight: 1.7, opacity: 0.9 }}>
                  Every print I sell starts as a real piece of art — brush, ink, bristol.
                  The blue-pencil lines you see in my prints aren't a filter. They're under
                  the ink because I leave them there on purpose.
                </p>
              </div>
              <Annotation rotate={4} color="blue" style={{ position: 'absolute', right: -10, top: 220, maxWidth: 150, fontSize: 22 }}>
                ↑ trust the<br />process
              </Annotation>
            </div>
          </div>

          {/* Influences */}
          <div style={{ marginTop: 100 }}>
            <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 14 }}>/ / INFLUENCES &amp; INHERITED LINES</div>
            <h2 className="t-display" style={{ fontSize: 'clamp(40px, 5vw, 64px)', margin: '0 0 24px', lineHeight: 0.95 }}>
              On the bookshelf, on the wall.
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }} className="influences-grid">
              {[
                { name: 'Mike Mignola', topic: 'spot blacks, silence' },
                { name: 'Becky Cloonan', topic: 'line economy' },
                { name: 'Sean Murphy', topic: 'brushy chaos' },
                { name: 'Frank Miller (early)', topic: 'shadow architecture' },
              ].map((p, i) => (
                <div key={p.name} style={{ transform: `rotate(${(i - 1.5) * 1.2}deg)` }}>
                  <SketchFrame thick>
                    <PlaceholderArt label={`INFLUENCE / ${p.name.toUpperCase()}`} aspect="3/4" style={{ minHeight: 200 }} />
                    <div style={{ padding: '10px 12px', borderTop: '2px solid var(--ink)' }}>
                      <div className="t-display" style={{ fontSize: 18, lineHeight: 1 }}>{p.name}</div>
                      <div className="t-hand" style={{ fontSize: 18, color: 'var(--red)', marginTop: 4 }}>— {p.topic}</div>
                    </div>
                  </SketchFrame>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div style={{ marginTop: 100 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 30, flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div className="t-mono" style={{ color: 'var(--red)' }}>/ / SO FAR</div>
                <h2 className="t-display" style={{ fontSize: 'clamp(40px, 5vw, 64px)', margin: '8px 0 0', lineHeight: 0.95 }}>Timeline.</h2>
              </div>
              <Annotation rotate={-3} color="blue" style={{ fontSize: 22, maxWidth: 220, textAlign: 'right' }}>
                ↑ a working artist's resume,<br />scribbled in margins
              </Annotation>
            </div>
            <div style={{ position: 'relative', paddingLeft: 40 }}>
              <div style={{ position: 'absolute', left: 12, top: 8, bottom: 8, width: 2, background: 'var(--ink)' }} />
              {[
                { year: '2014', title: 'First artist alley table', body: 'Local comic shop sidewalk sale. Sold 7 prints for $3 each. Decided this was the thing.' },
                { year: '2016', title: 'Graduated SVA — Illustration', body: 'Senior thesis was a 32-page silent comic. Faculty review: "more spot blacks."' },
                { year: '2018', title: 'First SDCC table', body: 'Artist alley, hall H. Cried in the car on the way home, in a good way.' },
                { year: '2021', title: 'Went full-time', body: "Left the day job. Started Fancifull as a print imprint. First sold-out run: 200 copies of 'Highway Ghost' in 8 hours." },
                { year: '2024', title: 'Process book release', body: "'Blue Lines' — a hardcover collection of unfinished pages and process scans." },
                { year: '2025', title: '5-con tour, currently inking', body: "Releasing the 'Neon Veins' folio across the convention season." },
              ].map((t, i) => (
                <div key={t.year} style={{ position: 'relative', paddingBottom: 28 }}>
                  <div style={{ position: 'absolute', left: -34, top: 4, width: 22, height: 22, borderRadius: '50%', background: i === 5 ? 'var(--red)' : 'var(--ink)', border: '3px solid var(--paper)', boxShadow: '0 0 0 2px var(--ink)' }} />
                  <div style={{ display: 'flex', gap: 18, alignItems: 'baseline', flexWrap: 'wrap' }}>
                    <div className="t-display" style={{ fontSize: 32, color: 'var(--red)', minWidth: 80 }}>{t.year}</div>
                    <div className="t-display" style={{ fontSize: 22 }}>{t.title}</div>
                  </div>
                  <p className="t-body" style={{ fontSize: 15, opacity: 0.85, marginTop: 4, maxWidth: 600 }}>{t.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Studio peek */}
          <div style={{ marginTop: 80 }}>
            <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 14 }}>/ / THE STUDIO</div>
            <h2 className="t-display" style={{ fontSize: 'clamp(40px, 5vw, 64px)', margin: '0 0 28px', lineHeight: 0.95 }}>
              Where the ink dries.
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gridTemplateRows: '200px 200px', gap: 18 }} className="studio-grid">
              <div style={{ gridRow: 'span 2', transform: 'rotate(-0.8deg)', position: 'relative' }}>
                <Pin top={-7} left="20%" />
                <Pin top={-7} left="80%" color="blue" />
                <SketchFrame thick style={{ height: '100%' }}>
                  <PlaceholderArt label="STUDIO WIDE / DRAFTING TABLE" style={{ height: '100%', minHeight: 0 }} />
                </SketchFrame>
              </div>
              <div style={{ transform: 'rotate(1.2deg)' }}>
                <SketchFrame thick style={{ height: '100%' }}>
                  <PlaceholderArt label="INK BOTTLES" style={{ height: '100%', minHeight: 0 }} />
                </SketchFrame>
              </div>
              <div style={{ transform: 'rotate(-1.4deg)' }}>
                <SketchFrame thick blue style={{ height: '100%' }}>
                  <PlaceholderArt label="BRISTOL STACK" style={{ height: '100%', minHeight: 0 }} />
                </SketchFrame>
              </div>
              <div style={{ gridColumn: 'span 2', transform: 'rotate(0.5deg)' }}>
                <SketchFrame thick style={{ height: '100%' }}>
                  <PlaceholderArt label="WORK-IN-PROGRESS / PINNED" style={{ height: '100%', minHeight: 0 }} />
                </SketchFrame>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div style={{ marginTop: 80, padding: 40, background: 'var(--ink)', color: 'var(--paper)', position: 'relative', overflow: 'hidden' }}>
            <div className="halftone-red" style={{ position: 'absolute', inset: 0, opacity: 0.2 }} />
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 30, flexWrap: 'wrap' }}>
              <div>
                <h3 className="t-display" style={{ fontSize: 'clamp(36px, 4vw, 52px)', margin: 0, lineHeight: 0.95, color: 'var(--paper)' }}>
                  Want to work together?
                </h3>
                <p className="t-body" style={{ marginTop: 10, fontSize: 16, opacity: 0.8, maxWidth: 540 }}>
                  Commissions open 4–6 weeks out. Original work, comic pages, cover illustrations, and convention pre-orders.
                </p>
              </div>
              <button onClick={() => navigate('contact')} className="btn-ink btn-red">
                Start a commission <IconArrow />
              </button>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .about-hero { grid-template-columns: 1fr !important; }
          .influences-grid { grid-template-columns: 1fr 1fr !important; }
          .studio-grid { grid-template-columns: 1fr !important; grid-template-rows: auto !important; }
        }
      `}</style>
    </div>
  );
}
