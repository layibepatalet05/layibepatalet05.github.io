import { useEffect } from 'react';

const SELECTOR = 'button, a[class*="rounded-full"], a[class*="rounded-lg"], a[class*="rounded-xl"], a[class*="rounded-md"]';

/**
 * Site-wide "magnetic" buttons: any button or button-style link drifts toward the
 * pointer (clamped to a few pixels) and springs back when the pointer leaves.
 * Mouse / trackpad only; off for touch screens and reduced motion.
 * Uses the CSS `translate` property so it never fights Tailwind transforms.
 */
export function useGlobalMagnetic(strength = 0.35, maxX = 10, maxY = 7) {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    type S = { x: number; y: number; tx: number; ty: number };
    const state = new WeakMap<HTMLElement, S>();
    const active = new Set<HTMLElement>();
    let cur: HTMLElement | null = null;
    let raf = 0;

    const st = (el: HTMLElement) => {
      let s = state.get(el);
      if (!s) state.set(el, (s = { x: 0, y: 0, tx: 0, ty: 0 }));
      return s;
    };
    const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
    const pick = (t: EventTarget | null) => {
      const el = (t as Element | null)?.closest?.(SELECTOR) as HTMLElement | null;
      if (!el || (el as HTMLButtonElement).disabled || el.closest('[data-no-magnet]')) return null;
      const r = el.getBoundingClientRect();
      return r.width > 320 || r.height > 90 ? null : el;
    };
    const tick = () => {
      raf = 0;
      active.forEach((el) => {
        const s = st(el);
        s.x += (s.tx - s.x) * 0.18;
        s.y += (s.ty - s.y) * 0.18;
        const done = Math.abs(s.tx - s.x) < 0.05 && Math.abs(s.ty - s.y) < 0.05;
        if (done && s.tx === 0 && s.ty === 0 && el !== cur) {
          s.x = s.y = 0;
          el.style.translate = '';
          active.delete(el);
        } else el.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
      });
      if (active.size) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const release = (el: HTMLElement | null) => {
      if (!el) return;
      const s = st(el);
      s.tx = s.ty = 0;
      active.add(el);
      kick();
    };
    const onMove = (e: PointerEvent) => {
      if (!fine.matches || reduce.matches || (e.pointerType && e.pointerType !== 'mouse')) return;
      const el = pick(e.target);
      if (el !== cur) {
        release(cur);
        cur = el;
      }
      if (!el) return;
      const s = st(el);
      const r = el.getBoundingClientRect();
      const cx = r.left - s.x + r.width / 2;
      const cy = r.top - s.y + r.height / 2;
      s.tx = clamp((e.clientX - cx) * strength, maxX);
      s.ty = clamp((e.clientY - cy) * strength, maxY);
      active.add(el);
      kick();
    };
    const reset = () => {
      release(cur);
      cur = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', reset);
    window.addEventListener('blur', reset);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', reset);
      window.removeEventListener('blur', reset);
    };
  }, [strength, maxX, maxY]);
}
