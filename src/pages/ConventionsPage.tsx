import type { Convention, NavigateFn } from '../types';
import { CONVENTIONS } from '../data/catalog';
import { PlaceholderArt, SketchFrame, Tape, Pin } from '../components/primitives';
import { IconArrow } from '../components/icons';
import { PageHeader } from '../components/primitives';

export function ConventionsPage({ navigate }: { navigate: NavigateFn }) {
  return (
    <div className="page-enter">
      <section style={{ padding: '60px var(--margin) 60px' }}>
        <div style={{ maxWidth: 1300, margin: '0 auto' }}>
          <PageHeader
            eyebrow="ON THE ROAD · 2025 SEASON"
            title={<>Tour<br />Sheet.</>}
            subtitle="Convention dates, booth numbers, exclusive releases, and pre-order pickup info. Pinned to the studio wall, updated as confirmations come in."
            annotation={<>↑ posted next to the<br />printer's schedule</>}
          />

          {/* Poster banner */}
          <div style={{ position: 'relative', marginTop: 50 }}>
            <Tape rotation={-6} top={-14} left={50} />
            <Tape rotation={8} top={-12} right={60} red />
            <Tape rotation={-3} top={-14} left="50%" />
            <SketchFrame thick blue shadow="ink" style={{ padding: '40px 36px', background: 'var(--paper-warm)', position: 'relative', overflow: 'hidden' }}>
              <div className="halftone" style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} />
              <div className="halftone-red" style={{ position: 'absolute', inset: 0, opacity: 0.1, pointerEvents: 'none' }} />
              <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 30, alignItems: 'center' }} className="poster-grid">
                <div>
                  <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 8 }}>/ NEXT STOP</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 8, flexWrap: 'wrap' }}>
                    <h2 className="t-display" style={{ fontSize: 'clamp(56px, 8vw, 110px)', margin: 0, lineHeight: 0.88 }}>ECCC</h2>
                    <span className="t-display" style={{ fontSize: 'clamp(28px, 4vw, 48px)', color: 'var(--red)' }}>'25</span>
                  </div>
                  <div className="t-display" style={{ fontSize: 26, marginBottom: 14 }}>EMERALD CITY COMIC CON · SEATTLE</div>
                  <div className="t-hand" style={{ fontSize: 28, color: 'var(--red)', marginBottom: 18, transform: 'rotate(-1.5deg)', display: 'inline-block' }}>
                    May 15–18 · Booth #1402 ✎
                  </div>
                  <p className="t-body" style={{ fontSize: 16, lineHeight: 1.6, opacity: 0.9, maxWidth: 500 }}>
                    Convention-exclusive variant prints, original art for sale, bust sketch commissions
                    available at the booth ($150). Reserve a slot in advance via the commission form —
                    pre-paid slots are pulled first.
                  </p>
                  <div style={{ marginTop: 22, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <button onClick={() => navigate('contact')} className="btn-ink btn-red">
                      Reserve bust slot <IconArrow />
                    </button>
                    <button onClick={() => navigate('shop')} className="btn-ink btn-outline">
                      View ECCC exclusive
                    </button>
                  </div>
                </div>
                <div style={{ position: 'relative' }}>
                  <SketchFrame thick style={{ padding: 16, transform: 'rotate(2.5deg)', background: 'var(--paper)' }}>
                    <PlaceholderArt label="ECCC '25 / EXCLUSIVE COVER" aspect="3/4" style={{ minHeight: 280 }} />
                  </SketchFrame>
                  <span className="stamp" style={{ position: 'absolute', bottom: -16, left: -16, background: 'var(--paper)' }}>ED. 50</span>
                </div>
              </div>
            </SketchFrame>
          </div>

          {/* Schedule grid */}
          <div style={{ marginTop: 100 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 30, flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div className="t-mono" style={{ color: 'var(--red)' }}>/ / FULL SCHEDULE</div>
                <h2 className="t-display" style={{ fontSize: 'clamp(40px, 5vw, 64px)', margin: '8px 0 0', lineHeight: 0.95 }}>'25 Tour Dates.</h2>
              </div>
              <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <span className="t-mono-sm" style={{ opacity: 0.7 }}>LEGEND:</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 10, height: 10, background: 'var(--red)' }} />
                  <span className="t-mono-sm">UPCOMING</span>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 10, height: 10, background: 'var(--blue-pencil)' }} />
                  <span className="t-mono-sm">PENDING</span>
                </span>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }} className="tour-grid">
              {CONVENTIONS.map((c, i) => (
                <ConCard key={c.id} con={c} index={i} navigate={navigate} />
              ))}
            </div>
          </div>

          {/* Logistics */}
          <div style={{ marginTop: 100 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }} className="logistics-grid">
              <SketchFrame thick style={{ padding: 30, position: 'relative' }}>
                <Pin top={-7} left="50%" />
                <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 8 }}>/ PRE-ORDER PICKUP</div>
                <h3 className="t-display" style={{ fontSize: 36, lineHeight: 1, margin: '0 0 16px' }}>Order online, pick up at the booth.</h3>
                <p className="t-body" style={{ fontSize: 15, lineHeight: 1.6, opacity: 0.9 }}>
                  Skip the line — order any print or pre-paid commission before the show, and pick it up at the booth on day 1.
                  You'll get a confirmation with a QR code; show it at the table.
                </p>
                <ol className="t-mono" style={{ paddingLeft: 18, marginTop: 16, fontSize: 12, lineHeight: 1.7 }}>
                  <li>BUY ONLINE BY 7 DAYS BEFORE SHOW</li>
                  <li>SELECT "PICK UP AT [CON]" AT CHECKOUT</li>
                  <li>BRING ID + QR CODE TO BOOTH</li>
                </ol>
              </SketchFrame>

              <SketchFrame thick shadow="red" style={{ padding: 30, background: 'var(--paper-warm)', position: 'relative', transform: 'rotate(0.8deg)' }}>
                <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 8 }}>/ COMMISSION SLOTS</div>
                <h3 className="t-display" style={{ fontSize: 36, lineHeight: 1, margin: '0 0 16px' }}>Reserve a con sketch.</h3>
                <p className="t-body" style={{ fontSize: 15, lineHeight: 1.6, opacity: 0.9 }}>
                  Bust sketches and full-body inks are available at every show. Pre-paid slots are drawn first, then walk-ups in order.
                </p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
                  <span className="tag tag-ink">Bust · $150</span>
                  <span className="tag tag-ink">Full Body · $300</span>
                  <span className="tag tag-red">Ink Wash · +$50</span>
                </div>
                <button onClick={() => navigate('contact')} className="btn-ink btn-red" style={{ marginTop: 22 }}>
                  Reserve a slot <IconArrow />
                </button>
              </SketchFrame>
            </div>
          </div>

          {/* Past cons */}
          <div style={{ marginTop: 100 }}>
            <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 14 }}>/ / PAST CONS · MEMORIES IN STAMPS</div>
            <h2 className="t-display" style={{ fontSize: 'clamp(40px, 5vw, 56px)', margin: '0 0 28px', lineHeight: 0.95 }}>The wall of stamps.</h2>
            <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
              {["SDCC '24", "NYCC '24", "ECCC '24", "RCCC '23", "C2E2 '23", "SDCC '22", "ECCC '22", "NYCC '21"].map((s, i) => (
                <span key={s} className="stamp" style={{ transform: `rotate(${(i - 3) * 3.5}deg)`, fontSize: 18, background: 'var(--paper)' }}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .poster-grid { grid-template-columns: 1fr !important; }
          .tour-grid { grid-template-columns: 1fr !important; }
          .logistics-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function ConCard({ con, index, navigate }: { con: Convention; index: number; navigate: NavigateFn }) {
  const isPending = con.status === 'pending';
  const rotation = ((index * 11) % 5 - 2) * 0.7;
  return (
    <div style={{ position: 'relative', transform: `rotate(${rotation}deg)` }}>
      <Pin top={-7} left="50%" color={isPending ? 'blue' : index % 2 ? 'red' : 'ink'} />
      <SketchFrame thick blue={index % 2 === 0} style={{ padding: 24, background: 'var(--paper)', position: 'relative', overflow: 'hidden', minHeight: 220 }}>
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: 8, background: isPending ? 'var(--blue-pencil)' : 'var(--red)' }} />
        <div style={{ marginLeft: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
            <span className="t-mono" style={{ color: isPending ? 'var(--blue-pencil)' : 'var(--red)' }}>{con.dates.toUpperCase()}</span>
            {isPending ? <span className="tag tag-blue">PENDING</span> : <span className="tag tag-ink">CONFIRMED</span>}
          </div>
          <h3 className="t-display" style={{ fontSize: 38, margin: '0 0 4px', lineHeight: 0.95 }}>{con.name}</h3>
          <div className="t-mono" style={{ opacity: 0.7, marginBottom: 14 }}>{con.city} · {con.booth}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'baseline' }}>
              <span className="t-mono-sm" style={{ color: 'var(--red)', minWidth: 80 }}>EXCLUSIVE</span>
              <span className="t-body" style={{ fontSize: 14 }}>{con.exclusive}</span>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'baseline' }}>
              <span className="t-mono-sm" style={{ color: 'var(--red)', minWidth: 80 }}>NOTE</span>
              <span className="t-hand" style={{ fontSize: 19, lineHeight: 1.2 }}>{con.note}</span>
            </div>
          </div>
          {!isPending && (
            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              <button onClick={() => navigate('contact')} className="btn-ink btn-outline btn-sm" style={{ flex: 1, justifyContent: 'center' }}>Reserve slot</button>
              <button onClick={() => navigate('shop')} className="btn-ink btn-outline btn-sm" style={{ flex: 1, justifyContent: 'center' }}>See exclusives</button>
            </div>
          )}
        </div>
      </SketchFrame>
    </div>
  );
}
