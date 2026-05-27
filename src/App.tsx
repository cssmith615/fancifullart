import { useState, useRef, useEffect } from 'react';
import type { Artwork, CartItem, Page } from './types';
import { NavBar } from './components/NavBar';
import { SiteFooter } from './components/SiteFooter';
import { CartDrawer } from './components/CartDrawer';
import { CursorTrail, SvgFilters } from './components/primitives';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { DetailPage } from './pages/DetailPage';
import { AboutPage } from './pages/AboutPage';
import { ConventionsPage } from './pages/ConventionsPage';
import { ContactPage } from './pages/ContactPage';
import './styles.css';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [pageArg, setPageArg] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [page]);

  function navigate(p: Page, arg: string | null = null) {
    setPage(p);
    setPageArg(arg);
  }

  function addToCart(art: Artwork, qty = 1) {
    setCart(prev => {
      const existing = prev.find(i => i.id === art.id);
      if (existing) return prev.map(i => i.id === art.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...art, qty }];
    });
    setCartOpen(true);
  }

  function removeFromCart(id: string) {
    setCart(prev => prev.filter(i => i.id !== id));
  }

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const navPage: Page = page === 'detail' ? 'shop' : page;

  // pageArg on the contact page is the artwork id to pre-fill
  const contactPrefilledArt = page === 'contact' && pageArg ? pageArg : null;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SvgFilters />
      <CursorTrail />

      <NavBar
        currentPage={navPage}
        navigate={navigate}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main ref={mainRef} style={{ flex: 1 }}>
        {page === 'home' && <HomePage navigate={navigate} />}
        {page === 'shop' && <ShopPage navigate={navigate} addToCart={addToCart} />}
        {page === 'detail' && <DetailPage artworkId={pageArg} navigate={navigate} addToCart={addToCart} />}
        {page === 'about' && <AboutPage navigate={navigate} />}
        {page === 'conventions' && <ConventionsPage navigate={navigate} />}
        {page === 'contact' && <ContactPage navigate={navigate} prefilledArt={contactPrefilledArt} />}
      </main>

      <SiteFooter navigate={navigate} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        removeFromCart={removeFromCart}
        navigate={navigate}
      />
    </div>
  );
}
