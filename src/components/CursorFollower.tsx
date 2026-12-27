import { useEffect, useRef, useState } from 'react';

/**
 * Custom cursor: a dot that follows the pointer exactly and a ring that trails it.
 * The ring grows over links and buttons, and shows a label over elements marked
 * data-cursor="view" (data-cursor-label overrides the text).
 * The native cursor is kept, so nothing is lost for accessibility. Mouse / trackpad
 * only: touch devices and reduced-motion users never get it.
 */
export function CursorFollower({ viewLabel }: { viewLabel: string }) {
  const [enabled, setEnabled] = useState(false);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState(viewLabel);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener('change', update);
    reduce.addEventListener('change', update);
    return () => {
      fine.removeEventListener('change', update);
      reduce.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let frame = 0;

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    const setHidden = (hidden: boolean) => {
      ring.current?.setAttribute('data-hidden', String(hidden));
      dot.current?.setAttribute('data-hidden', String(hidden));
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      setHidden(false);
      const target = (e.target as Element | null)?.closest?.('[data-cursor], a, button, [role="tab"], label, summary');
      let state = 'default';
      if (target) {
        const kind = target.getAttribute('data-cursor');
        if (kind === 'view') {
          state = 'view';
          setLabel(target.getAttribute('data-cursor-label') || viewLabel);
        } else state = 'link';
      }
      ring.current?.setAttribute('data-state', state);
    };
    const onLeave = () => setHidden(true);

    frame = requestAnimationFrame(loop);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, viewLabel]);

  if (!enabled) return null;
  return (
    <>
      <div ref={ring} aria-hidden className="cursor-ring" data-hidden="true" data-state="default">
        <span>{label}</span>
      </div>
      <div ref={dot} aria-hidden className="cursor-dot" data-hidden="true" />
    </>
  );
}
