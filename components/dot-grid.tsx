'use client';

import { useEffect, useRef } from 'react';

/**
 * The hero's dot grid, with a hidden layer: move the pointer over the hero and the
 * dots under it light up in volt. Only on devices with a real hover pointer.
 */
export function DotGrid() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let frame = 0;
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--x', `${event.clientX - rect.left}px`);
        el.style.setProperty('--y', `${event.clientY - rect.top}px`);
        el.dataset.active = 'true';
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      el.dataset.active = 'false';
    };

    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="dot-grid absolute inset-0" />
      <div className="dot-grid-glow absolute inset-0" />
    </div>
  );
}
