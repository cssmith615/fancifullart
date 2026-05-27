import type { CartItem, NavigateFn } from '../types';
import { PlaceholderArt } from './primitives';
import { IconArrow, IconClose } from './icons';

export function CartDrawer({ open, onClose, cart, removeFromCart, navigate }: {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  removeFromCart: (id: string) => void;
  navigate: NavigateFn;
}) {
  if (!open) return null;
  const subtotal = cart.reduce((s, item) => s + item.price * item.qty, 0);

  function handleCheckout() {
    if (cart.length === 0) return;
    // If all items have Square URLs, open the first one
    // Multi-item checkout: open each Square URL in sequence
    // TODO: replace with a Square Online Store link when one is created
    const urls = cart.flatMap(item => item.squareUrl ? Array(item.qty).fill(item.squareUrl) : []);
    if (urls.length > 0) {
      urls.forEach((url, i) => setTimeout(() => window.open(url, '_blank'), i * 300));
    } else {
      alert('Square checkout not configured yet — contact us at fancifullart@hotmail.com to purchase.');
    }
  }

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <aside className="drawer">
        <div style={{ padding: '22px 24px', borderBottom: '2.5px solid var(--ink)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="t-mono" style={{ color: 'var(--red)' }}>/ ORDER PAD</div>
            <div className="t-display" style={{ fontSize: 36, marginTop: 4 }}>YOUR BAG</div>
          </div>
          <button onClick={onClose} style={{ padding: 6 }}><IconClose /></button>
        </div>

        {cart.length === 0 ? (
          <div style={{ padding: '40px 24px', textAlign: 'center' }}>
            <div className="t-hand" style={{ fontSize: 38, color: 'var(--ink)', transform: 'rotate(-3deg)', marginBottom: 20 }}>
              empty for now —
            </div>
            <PlaceholderArt label="ART GOES HERE" aspect="4/3" style={{ maxWidth: 260, margin: '0 auto' }} />
            <button onClick={() => { onClose(); navigate('shop'); }}
                    className="btn-ink btn-red" style={{ marginTop: 26 }}>
              Browse Prints <IconArrow />
            </button>
          </div>
        ) : (
          <>
            <div style={{ padding: '16px 24px' }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: 14, padding: '16px 0', borderBottom: '1px dashed rgba(15,14,12,0.3)' }}>
                  <div style={{ width: 70, flexShrink: 0 }}>
                    <PlaceholderArt aspect="1" style={{ width: 70, height: 70 }} imageSrc={item.imageSrc} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="t-display" style={{ fontSize: 18, lineHeight: 1 }}>{item.title}</div>
                    <div className="t-mono-sm" style={{ opacity: 0.6, marginTop: 4 }}>{item.edition}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                      <span className="t-mono" style={{ fontSize: 13, fontWeight: 700 }}>${item.price} × {item.qty}</span>
                      <button onClick={() => removeFromCart(item.id)} className="t-mono-sm" style={{ color: 'var(--red)' }}>
                        remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ padding: '20px 24px', borderTop: '2.5px solid var(--ink)', background: 'var(--paper-warm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                <span className="t-mono">SUBTOTAL</span>
                <span className="t-display" style={{ fontSize: 32 }}>${subtotal}</span>
              </div>
              <div className="t-hand" style={{ fontSize: 18, color: 'var(--ink)', opacity: 0.7, marginBottom: 16 }}>
                shipping calculated at checkout —
              </div>
              <button className="btn-ink btn-red" style={{ width: '100%', justifyContent: 'center' }} onClick={handleCheckout}>
                Checkout via Square <IconArrow />
              </button>
              <div className="t-mono-sm" style={{ marginTop: 12, opacity: 0.6, textAlign: 'center' }}>
                You'll be redirected to a secure Square payment page.
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
