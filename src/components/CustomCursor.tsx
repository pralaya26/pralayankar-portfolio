import { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (min-width: 900px)');
    setEnabled(media.matches);
    const onMedia = () => setEnabled(media.matches);
    media.addEventListener?.('change', onMedia);
    const onMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      const target = event.target as HTMLElement | null;
      setHovered(Boolean(target?.closest('a, button, [data-cursor-hover]')));
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      media.removeEventListener?.('change', onMedia);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  if (!enabled) return null;
  return (
    <div className={`custom-cursor ${hovered ? 'is-hovered' : ''}`} style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }} aria-hidden="true">
      <span />
    </div>
  );
};

export default CustomCursor;
