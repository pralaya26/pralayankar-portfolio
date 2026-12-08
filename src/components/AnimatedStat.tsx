import { useEffect, useRef, useState } from 'react';

type AnimatedStatProps = { value: number | '∞'; label: string; suffix?: string };

const AnimatedStat = ({ value, label, suffix = '' }: AnimatedStatProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [count, setCount] = useState<number | '∞'>(value === '∞' ? '∞' : 0);

  useEffect(() => {
    if (value === '∞') return;
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(value);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const duration = 850;
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <div className="stat-item" ref={ref}><strong>{count}{suffix}</strong><span>{label}</span></div>;
};

export default AnimatedStat;
