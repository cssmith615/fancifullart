import { useState } from 'react';
import type { ReactNode } from 'react';
import type { NavigateFn } from '../types';
import { COMMISSION_TYPES } from '../data/catalog';
import { PlaceholderArt, SketchFrame, Pin, Annotation } from '../components/primitives';
import { IconArrow } from '../components/icons';
import { PageHeader } from '../components/primitives';

// Replace with your Formspree endpoint once you sign up at formspree.io
// Create a free account, make a new form, and paste the endpoint here.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

interface FormData {
  name: string;
  email: string;
  type: string;
  referencing: string;
  timeline: string;
  budget: string;
  description: string;
  contact_pref: string;
  convention: string;
}

const SLIP_NO = String(Math.floor(Math.random() * 9000) + 1000);

export function ContactPage({ navigate, prefilledArt }: {
  navigate: NavigateFn;
  prefilledArt?: string | null;
}) {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    type: 'bust',
    referencing: prefilledArt ? `Referencing: ${prefilledArt}` : '',
    timeline: 'no-rush',
    budget: '',
    description: '',
    contact_pref: 'email',
    convention: 'online',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  function update<K extends keyof FormData>(k: K, v: FormData[K]) {
    setForm(f => ({ ...f, [k]: v }));
    if (errors[k]) setErrors(e => { const n = { ...e }; delete n[k]; return n; });
  }

  function validate(toStep: number | 'submit') {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (toStep === 'submit' || (toStep as number) >= 2) {
      if (!form.name.trim()) e.name = '← what should I call you?';
      if (!form.email.trim()) e.email = '← need an address to write back to';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = '← that email looks off';
    }
    if (toStep === 'submit') {
      if (form.description.trim().length < 20) e.description = '← give me a sentence or two!';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate('submit')) return;
    setSubmitting(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, _subject: `Commission inquiry from ${form.name}` }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        // Fallback: open mailto if Formspree isn't configured
        const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nType: ${form.type}\nDescription: ${form.description}\nTimeline: ${form.timeline}\nBudget: ${form.budget}`);
        window.location.href = `mailto:fancifullart@hotmail.com?subject=Commission Inquiry — ${form.type}&body=${body}`;
      }
    } catch {
      // Fallback: mailto
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nType: ${form.type}\nDescription: ${form.description}\nTimeline: ${form.timeline}\nBudget: ${form.budget}`);
      window.location.href = `mailto:fancifullart@hotmail.com?subject=Commission Inquiry — ${form.type}&body=${body}`;
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="page-enter">
        <section style={{ padding: '100px var(--margin)', minHeight: '60vh' }}>
          <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
            <span className="stamp" style={{ position: 'absolute', top: 0, right: 60, fontSize: 26, background: 'var(--paper)' }}>RECEIVED</span>
            <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 12 }}>/ / SLIP №{SLIP_NO}</div>
            <h1 className="t-display" style={{ fontSize: 'clamp(60px, 10vw, 120px)', lineHeight: 0.88, margin: '0 0 24px' }}>
              Inquiry<br />sent<span style={{ color: 'var(--red)' }}>.</span>
            </h1>
            <p className="t-body" style={{ fontSize: 18, lineHeight: 1.6, opacity: 0.9, maxWidth: 540, margin: '0 auto' }}>
              Got it, <strong>{form.name}</strong>. I'll review and write back within 48 hours
              (usually faster — it depends on whether I'm at a convention).
            </p>
            <p className="t-hand" style={{ fontSize: 30, color: 'var(--red)', marginTop: 20, transform: 'rotate(-2deg)', display: 'inline-block' }}>
              thanks. talk soon — Peter ✎
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginTop: 40, flexWrap: 'wrap' }}>
              <button onClick={() => navigate('shop')} className="btn-ink btn-red">Browse the shop <IconArrow /></button>
              <button onClick={() => { setSubmitted(false); setStep(1); setForm({ name: '', email: '', type: 'bust', referencing: '', timeline: 'no-rush', budget: '', description: '', contact_pref: 'email', convention: 'online' }); }} className="btn-ink btn-outline">Send another inquiry</button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <section style={{ padding: '60px var(--margin) 60px' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <PageHeader
            eyebrow="COMMISSIONS · INQUIRY SHEET"
            title={<>Commission<br />Slip.</>}
            subtitle="Fill this out like a request form at a print shop. The more specific you can be — references, dimensions, dream pose — the faster I can give you a real quote."
            annotation={<>↓ a real human<br />reads every one.</>}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 40, marginTop: 50 }} className="commission-grid">
            {/* Form */}
            <SketchFrame thick blue style={{ padding: 36, background: 'var(--paper)', position: 'relative' }}>
              <div style={{ borderBottom: '2.5px solid var(--ink)', paddingBottom: 20, marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
                <div>
                  <div className="t-display" style={{ fontSize: 36, lineHeight: 1 }}>COMMISSION REQUEST</div>
                  <div className="t-mono-sm" style={{ marginTop: 6, opacity: 0.6 }}>FORM CR-2 · TRIPLICATE · KEEP COPY FOR RECORDS</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="t-mono-sm" style={{ opacity: 0.6 }}>SLIP №</div>
                  <div className="t-display" style={{ fontSize: 22 }}>{SLIP_NO}</div>
                </div>
              </div>

              {/* Step indicator */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
                {[1, 2, 3].map(n => (
                  <div key={n} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ height: 6, background: step >= n ? 'var(--red)' : 'rgba(15,14,12,0.15)', transition: 'background 0.2s' }} />
                    <div className="t-mono-sm" style={{ color: step >= n ? 'var(--red)' : 'var(--ink)', opacity: step >= n ? 1 : 0.5 }}>
                      0{n} · {n === 1 ? 'WHO' : n === 2 ? 'WHAT' : 'WHERE / WHEN'}
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={submit}>
                {step === 1 && (
                  <div>
                    <h3 className="t-display" style={{ fontSize: 30, margin: '0 0 16px' }}>Who's asking?</h3>
                    <Field label="Name" required error={errors.name}>
                      <input className={`field-input ${errors.name ? 'error' : ''}`} value={form.name} onChange={e => update('name', e.target.value)} placeholder="Your name (or what you go by)" />
                    </Field>
                    <Field label="Email" required error={errors.email}>
                      <input type="email" className={`field-input ${errors.email ? 'error' : ''}`} value={form.email} onChange={e => update('email', e.target.value)} placeholder="where I write back" />
                    </Field>
                    <Field label="Preferred contact">
                      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                        {[{ id: 'email', label: 'Email' }, { id: 'ig', label: 'Instagram DM' }, { id: 'con', label: 'Talk at next con' }].map(o => (
                          <label key={o.id} className="radio-pill">
                            <input type="radio" name="cp" value={o.id} checked={form.contact_pref === o.id} onChange={e => update('contact_pref', e.target.value)} />
                            <span>{o.label}</span>
                          </label>
                        ))}
                      </div>
                    </Field>
                    <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end' }}>
                      <button type="button" className="btn-ink btn-red" onClick={() => { if (validate(2)) setStep(2); }}>Continue <IconArrow /></button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 className="t-display" style={{ fontSize: 30, margin: '0 0 16px' }}>What are we making?</h3>
                    <Field label="Commission type" required>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {COMMISSION_TYPES.map(t => (
                          <label key={t.id} className={`type-row ${form.type === t.id ? 'selected' : ''}`}>
                            <input type="radio" name="type" value={t.id} checked={form.type === t.id} onChange={e => update('type', e.target.value)} />
                            <div style={{ flex: 1 }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                                <span className="t-display" style={{ fontSize: 20 }}>{t.label}</span>
                                <span className="t-mono" style={{ color: 'var(--red)' }}>{t.price}</span>
                              </div>
                              <div className="t-mono-sm" style={{ opacity: 0.65, marginTop: 2 }}>{t.desc} · turnaround {t.turn}</div>
                            </div>
                          </label>
                        ))}
                      </div>
                    </Field>
                    <Field label="Describe what you have in mind" required error={errors.description}>
                      <textarea className={`field-input ${errors.description ? 'error' : ''}`} rows={5} value={form.description} onChange={e => update('description', e.target.value)} placeholder="Character(s), scene, mood, references — anything that helps me see the piece." />
                      <div className="t-mono-sm" style={{ marginTop: 4, opacity: 0.5, textAlign: 'right' }}>{form.description.length} chars · min 20</div>
                    </Field>
                    {form.referencing && (
                      <Field label="Referencing">
                        <input className="field-input" value={form.referencing} onChange={e => update('referencing', e.target.value)} />
                      </Field>
                    )}
                    <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between' }}>
                      <button type="button" className="btn-ink btn-outline" onClick={() => setStep(1)}>← Back</button>
                      <button type="button" className="btn-ink btn-red" onClick={() => { if (form.description.trim().length < 20) { setErrors(e => ({ ...e, description: '← give me a sentence or two!' })); return; } setStep(3); }}>Continue <IconArrow /></button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h3 className="t-display" style={{ fontSize: 30, margin: '0 0 16px' }}>Where &amp; when?</h3>
                    <Field label="Timeline">
                      <select className="field-input" value={form.timeline} onChange={e => update('timeline', e.target.value)}>
                        <option value="no-rush">Whenever — no rush</option>
                        <option value="6w">Need it in ~6 weeks</option>
                        <option value="4w">Need it in ~4 weeks (rush fee may apply)</option>
                        <option value="convention">Pickup at a specific convention</option>
                        <option value="gift">It's a gift — flexible</option>
                      </select>
                    </Field>
                    <Field label="Where should we hand it off?">
                      <select className="field-input" value={form.convention} onChange={e => update('convention', e.target.value)}>
                        <option value="online">Ship to me (preferred for most)</option>
                        <option value="eccc-25">Pickup at ECCC '25 (Seattle, May)</option>
                        <option value="sdcc-25">Pickup at SDCC '25 (San Diego, July)</option>
                        <option value="nycc-25">Pickup at NYCC '25 (New York, Oct)</option>
                        <option value="rcc-25">Pickup at RCCC '25 (Portland, Sept)</option>
                      </select>
                    </Field>
                    <Field label="Budget (optional)">
                      <input className="field-input" value={form.budget} onChange={e => update('budget', e.target.value)} placeholder="e.g. $300–500 — helpful but not required" />
                    </Field>
                    <div style={{ marginTop: 20, padding: 16, background: 'var(--paper-warm)', border: '2px dashed var(--ink)' }}>
                      <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 8 }}>/ SLIP SUMMARY</div>
                      <ul className="t-body" style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 14, display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <li><strong>{form.name || '—'}</strong> · {form.email || '—'}</li>
                        <li>{COMMISSION_TYPES.find(t => t.id === form.type)?.label}</li>
                        <li>Timeline: {form.timeline === 'no-rush' ? 'Whenever' : form.timeline}</li>
                        <li>Handoff: {form.convention === 'online' ? 'Ship' : form.convention.toUpperCase()}</li>
                      </ul>
                    </div>
                    <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between' }}>
                      <button type="button" className="btn-ink btn-outline" onClick={() => setStep(2)}>← Back</button>
                      <button type="submit" className="btn-ink btn-red" disabled={submitting}>
                        {submitting ? 'Sending...' : <>Submit inquiry <IconArrow /></>}
                      </button>
                    </div>
                  </div>
                )}
              </form>

              <Annotation rotate={3} color="blue" style={{ position: 'absolute', bottom: -50, right: 20, fontSize: 22, maxWidth: 200, textAlign: 'right' }}>
                ↑ I'll respond in<br />~48 hours.
              </Annotation>
            </SketchFrame>

            {/* Aside */}
            <aside style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <SketchFrame thick shadow="red" style={{ padding: 24, background: 'var(--paper-warm)', transform: 'rotate(0.8deg)' }}>
                <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 8 }}>/ NOT A COMMISSION?</div>
                <h3 className="t-display" style={{ fontSize: 28, margin: '0 0 14px', lineHeight: 1 }}>Other ways to reach me.</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <li>
                    <div className="t-mono-sm" style={{ color: 'var(--red)' }}>EMAIL</div>
                    <a href="mailto:fancifullart@hotmail.com" className="t-body" style={{ fontSize: 15, textDecoration: 'underline', textUnderlineOffset: 3 }}>fancifullart@hotmail.com</a>
                  </li>
                  <li>
                    <div className="t-mono-sm" style={{ color: 'var(--red)' }}>INSTAGRAM</div>
                    <a href="https://www.instagram.com/fancifullart" target="_blank" rel="noreferrer" className="t-body" style={{ fontSize: 15, textDecoration: 'underline', textUnderlineOffset: 3 }}>@fancifullart</a>
                  </li>
                  <li>
                    <div className="t-mono-sm" style={{ color: 'var(--red)' }}>IN PERSON</div>
                    <button onClick={() => navigate('conventions')} className="t-body" style={{ fontSize: 15, textDecoration: 'underline', textUnderlineOffset: 3 }}>at any con on the tour →</button>
                  </li>
                </ul>
              </SketchFrame>

              <SketchFrame thick style={{ padding: 24, position: 'relative' }}>
                <Pin top={-7} left="20%" color="red" />
                <Pin top={-7} left="80%" color="ink" />
                <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 10 }}>/ WHAT TO EXPECT</div>
                <ol style={{ paddingLeft: 18, fontSize: 14, lineHeight: 1.7, margin: 0 }}>
                  <li className="t-body">You send this slip.</li>
                  <li className="t-body">I write back with a quote &amp; sketch timeline.</li>
                  <li className="t-body">Half down to book the slot.</li>
                  <li className="t-body">Pencil pass for your approval.</li>
                  <li className="t-body">Final inks, scan, mail.</li>
                </ol>
                <p className="t-hand" style={{ marginTop: 14, fontSize: 22, color: 'var(--red)' }}>— no surprises. ever.</p>
              </SketchFrame>

              <SketchFrame style={{ padding: 16 }}>
                <PlaceholderArt label="SAMPLE COMMISSION / PROCESS" aspect="4/3" />
                <div className="t-mono-sm" style={{ marginTop: 10, opacity: 0.7 }}>EXAMPLE: bust commission, pencil → ink → final</div>
              </SketchFrame>
            </aside>
          </div>
        </div>
      </section>

      <style>{`
        .radio-pill { display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border: 2px solid var(--ink); filter: url(#rough-edge-soft); cursor: pointer; font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; background: var(--paper); }
        .radio-pill input { display: none; }
        .radio-pill:has(input:checked) { background: var(--ink); color: var(--paper); }
        .type-row { display: flex; gap: 14px; padding: 14px; border: 2px solid var(--ink); filter: url(#rough-edge-soft); cursor: pointer; background: var(--paper); transition: background 0.15s; }
        .type-row.selected { background: var(--paper-warm); border-color: var(--red); }
        .type-row input { margin-top: 4px; accent-color: var(--red); }
        .type-row:hover { background: var(--paper-warm); }
        @media (max-width: 900px) {
          .commission-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: ReactNode }) {
  return (
    <div className="field">
      <div className="field-label">
        <span>{label}</span>
        {required && <span className="req">*</span>}
      </div>
      {children}
      {error && <div className="field-error">{error}</div>}
    </div>
  );
}
