export function IconArrow({ direction = 'right', size = 24, color = 'currentColor' }: {
  direction?: 'right' | 'left' | 'up' | 'down';
  size?: number;
  color?: string;
}) {
  const rot = { right: 0, left: 180, up: -90, down: 90 }[direction];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
         style={{ transform: `rotate(${rot}deg)`, display: 'inline-block' }}>
      <path d="M3 12 L19 12 M14 7 L20 12 L14 17" stroke={color} strokeWidth="2.3"
            strokeLinecap="round" strokeLinejoin="round" filter="url(#rough-edge-soft)" />
    </svg>
  );
}

export function IconCart({ size = 22, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
         strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 4 L5 4 L7 14 L18 14 L20 7 L8 7" />
      <circle cx="9" cy="19" r="1.5" fill={color} />
      <circle cx="17" cy="19" r="1.5" fill={color} />
    </svg>
  );
}

export function IconClose({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2.4" strokeLinecap="round">
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );
}
