import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export function useLenis(activeKey) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.05,
      smoothWheel: true,
      allowNestedScroll: false,
      anchors: {
        offset: -76,
      },
      virtualScroll: ({ deltaX, deltaY, event }) => {
        const target = event?.target;
        const slider =
          target instanceof Element ? target.closest('[data-horizontal-slider]') : null;
        // Let native horizontal scroll handle trackpad X swipes over sliders; keep vertical scroll on Lenis
        if (slider && Math.abs(deltaX) > Math.abs(deltaY)) {
          return false;
        }
        return true;
      },
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [activeKey]);

  const scrollToTarget = (selectorOrEl, offset = -76) => {
    const el =
      typeof selectorOrEl === 'string'
        ? document.querySelector(selectorOrEl)
        : selectorOrEl;
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: Math.max(0, top) });
    }
  };

  return { scrollToTarget };
}
