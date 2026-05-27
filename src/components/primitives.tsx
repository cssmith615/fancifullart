import { useEffect } from 'react';
import type { CSSProperties, ReactNode } from 'react';

// ---- PlaceholderArt ----
export function PlaceholderArt({
  label,
  aspect,
  className = '',
  variant = 'stripe',
  children,
  style = {},
  imageSrc,
}: {
  label?: string;
  aspect?: string;
  className?: string;
  variant?: 'stripe' | 'halftone' | 'cross';
  children?: ReactNode;
  style?: CSSProperties;
  imageSrc?: string;
}) {
  const variantClass = { stripe: 'placeholder-art', halftone: 'placeholder-art halftone-art', cross: 'placeholder-art cross-art' }[variant];
  const aspectStyle: CSSProperties = aspect ? { aspectRatio: aspect.replace('/', ' / ') } : {};

  if (imageSrc) {
    return (
      <div className={`${variantClass} ${className}`} style={{ ...aspectStyle, ...style, position: 'relative' }}>
        <img src={imageSrc} alt={label ?? ''} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        {children}
      </div>
    );
  }

  return (
    <div className={`${variantClass} ${className}`} style={{ ...aspectStyle, ...style }}>
      <svg className="construction" viewBox="0 0 100 100" preserveAspectRatio="none"
           style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18, pointerEvents: 'none' }}>
        <line x1="0" y1="50" x2="100" y2="50" stroke="var(--blue-pencil)" strokeWidth="0.2" />
        <line x1="50" y1="0" x2="50" y2="100" stroke="var(--blue-pencil)" strokeWidth="0.2" />
        <line x1="0" y1="0" x2="100" y2="100" stroke="var(--blue-pencil)" strokeWidth="0.15" strokeDasharray="1.5 1.5" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="var(--blue-pencil)" strokeWidth="0.15" strokeDasharray="1.5 1.5" />
      </svg>
      {label && <div className="placeholder-label">{label}</div>}
      {children}
    </div>
  );
}

// ---- SketchFrame ----
export function SketchFrame({
  children,
  thick = false,
  blue = false,
  shadow = 'ink',
  rotate = 0,
  className = '',
  style = {},
  onClick,
}: {
  children: ReactNode;
  thick?: boolean;
  blue?: boolean;
  shadow?: 'ink' | 'red' | 'soft' | 'none';
  rotate?: number;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
}) {
  const cls = [
    thick ? 'ink-panel-thick' : 'ink-panel',
    shadow === 'ink' ? 'panel-shadow' : shadow === 'red' ? 'panel-shadow-red' : shadow === 'soft' ? 'panel-shadow-soft' : '',
    blue ? 'blue-pencil-under' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={cls} style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined, ...style }} onClick={onClick}>
      {children}
    </div>
  );
}

// ---- Tape ----
export function Tape({
  rotation = 0, top, left, right, bottom, red = false, style = {},
}: {
  rotation?: number;
  top?: number | string;
  left?: number | string;
  right?: number | string;
  bottom?: number | string;
  red?: boolean;
  style?: CSSProperties;
}) {
  return (
    <div className={`tape ${red ? 'tape-red' : ''}`}
         style={{ top, left, right, bottom, transform: `rotate(${rotation}deg)`, ...style }} />
  );
}

// ---- Pin ----
export function Pin({ top = -7, left = '50%', color = 'red' }: {
  top?: number;
  left?: string | number;
  color?: 'red' | 'blue' | 'ink';
}) {
  const colors = {
    red: 'radial-gradient(circle at 35% 35%, #ff5f6d 0%, var(--red) 60%, var(--red-deep) 100%)',
    blue: 'radial-gradient(circle at 35% 35%, #91c5e6 0%, var(--blue-pencil) 60%, #3a78a9 100%)',
    ink: 'radial-gradient(circle at 35% 35%, #555 0%, #1a1a1a 60%, #000 100%)',
  };
  return <div className="pin" style={{ top, left, transform: 'translateX(-50%)', background: colors[color] }} />;
}

// ---- BrushDivider ----
export function BrushDivider({ red = false, opacity = 0.85 }: { red?: boolean; opacity?: number }) {
  return <div className="brush-divider" style={{ background: red ? 'var(--red)' : 'var(--ink)', opacity }} />;
}

// ---- Annotation ----
export function Annotation({
  children, color = 'red', rotate = -4, arrow, className = '', style = {},
}: {
  children: ReactNode;
  color?: 'red' | 'blue' | 'ink';
  rotate?: number;
  arrow?: 'left' | 'right' | 'down';
  className?: string;
  style?: CSSProperties;
}) {
  const colorClass = color === 'blue' ? 'annotation-blue' : color === 'ink' ? 'annotation-ink' : 'annotation';
  return (
    <div className={`${colorClass} ${className}`} style={{ transform: `rotate(${rotate}deg)`, ...style }}>
      {arrow === 'left' && <span style={{ marginRight: 6 }}>→</span>}
      {children}
      {arrow === 'right' && <span style={{ marginLeft: 6 }}>←</span>}
      {arrow === 'down' && <div style={{ fontSize: '1.4em', marginTop: 4 }}>↓</div>}
    </div>
  );
}

// ---- CursorTrail ----
export function CursorTrail({ enabled = true }: { enabled?: boolean }) {
  useEffect(() => {
    if (!enabled) return;
    const dots: HTMLElement[] = [];
    const MAX = 14;
    let frame = 0;

    function onMove(e: MouseEvent) {
      frame++;
      if (frame % 2 !== 0) return;
      const dot = document.createElement('div');
      dot.className = 'ink-trail-dot';
      const size = 4 + Math.random() * 6;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - size / 2 + (Math.random() - 0.5) * 4}px`;
      dot.style.top = `${e.clientY - size / 2 + (Math.random() - 0.5) * 4}px`;
      dot.style.opacity = '0.45';
      dot.style.transition = 'opacity 0.7s ease-out, transform 0.7s';
      document.body.appendChild(dot);
      dots.push(dot);
      requestAnimationFrame(() => {
        dot.style.opacity = '0';
        dot.style.transform = `translate(${(Math.random() - 0.5) * 8}px, ${(Math.random() - 0.5) * 8}px) scale(0.4)`;
      });
      setTimeout(() => { dot.remove(); dots.shift(); }, 800);
      if (dots.length > MAX) {
        const old = dots.shift();
        if (old) old.remove();
      }
    }

    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      dots.forEach(d => d.remove());
    };
  }, [enabled]);
  return null;
}

// ---- PageHeader ----
export function PageHeader({ eyebrow, title, subtitle, annotation, align = 'left' }: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  annotation?: ReactNode;
  align?: 'left' | 'center';
}) {
  return (
    <div style={{ marginBottom: 40, textAlign: align, position: 'relative', paddingTop: 20 }}>
      {eyebrow && (
        <div className="t-mono" style={{ color: 'var(--red)', marginBottom: 8 }}>/ / {eyebrow}</div>
      )}
      <h1 className="t-display" style={{ fontSize: 'clamp(54px, 9vw, 120px)', margin: 0, color: 'var(--ink)', position: 'relative', display: 'inline-block' }}>
        {title}
      </h1>
      {annotation && (
        <Annotation rotate={-3} style={{ position: 'absolute', right: 0, top: 0, maxWidth: 220, fontSize: 26 }}>
          {annotation}
        </Annotation>
      )}
      {subtitle && (
        <p className="t-body" style={{ marginTop: 16, maxWidth: 620, fontSize: 17, opacity: 0.85 }}>{subtitle}</p>
      )}
      <div style={{ marginTop: 20, maxWidth: 480 }}>
        <BrushDivider />
      </div>
    </div>
  );
}

// ---- SvgFilters — render once at app root ----
export function SvgFilters() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="rough-edge">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
        <filter id="rough-edge-soft">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="5" />
          <feDisplacementMap in="SourceGraphic" scale="1.2" />
        </filter>
        <filter id="rough-edge-strong">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="9" />
          <feDisplacementMap in="SourceGraphic" scale="3.5" />
        </filter>
        <filter id="paper-texture">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.08 0" />
        </filter>
      </defs>
    </svg>
  );
}
