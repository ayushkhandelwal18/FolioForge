import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function HorizontalSlider({
  items = [],
  renderItem,
  getKey,
  label = 'Items slider',
  twoColAtTwo = true,
}) {
  const trackRef = useRef(null);
  const dragState = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const [hasOverflow, setHasOverflow] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const count = Array.isArray(items) ? items.length : 0;

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const overflows = maxScroll > 4;
    setHasOverflow(overflows);
    setCanPrev(overflows && el.scrollLeft > 4);
    setCanNext(overflows && el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    if (count <= 2) {
      setHasOverflow(false);
      setCanPrev(false);
      setCanNext(false);
      return;
    }

    const el = trackRef.current;
    if (!el) return;

    updateScrollState();

    const observer = new ResizeObserver(() => updateScrollState());
    observer.observe(el);
    window.addEventListener('resize', updateScrollState);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScrollState);
    };
  }, [count, updateScrollState]);

  const scrollByStep = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const firstSlide = el.querySelector('[data-slide]');
    const step = firstSlide ? firstSlide.getBoundingClientRect().width + 20 : el.clientWidth * 0.85;
    el.scrollBy({
      left: direction * step,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  const handleKeyDown = (e) => {
    if (!hasOverflow) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByStep(-1);
    }
  };

  const handlePointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (e.target.closest('a, button, input, textarea, select')) return;
    const el = trackRef.current;
    if (!el || !hasOverflow) return;

    dragState.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragState.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) {
      dragState.current.moved = true;
      el.scrollLeft = dragState.current.startScroll - dx;
    }
  };

  const handlePointerUp = () => {
    dragState.current.active = false;
    setTimeout(() => {
      dragState.current.moved = false;
    }, 0);
  };

  const handleClickCapture = (e) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  if (count === 0) return null;

  // For 1 or 2 items, render a balanced grid with zero empty gaps and no slider chrome
  if (count === 1) {
    return <div className="max-w-2xl">{renderItem(items[0], 0)}</div>;
  }

  if (count === 2 && twoColAtTwo) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {items.map((item, idx) => (
          <div key={getKey ? getKey(item, idx) : idx} className="h-full">
            {renderItem(item, idx)}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      data-horizontal-slider
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className="space-y-4"
    >
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onClickCapture={handleClickCapture}
        tabIndex={hasOverflow ? 0 : undefined}
        className={`slider-track flex items-stretch gap-5 overflow-x-auto pb-2 focus:outline-none ${
          hasOverflow ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        {items.map((item, idx) => (
          <div
            key={getKey ? getKey(item, idx) : idx}
            data-slide
            className="slider-slide flex w-[86%] shrink-0 sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]"
          >
            <div className="w-full">{renderItem(item, idx)}</div>
          </div>
        ))}
      </div>

      {hasOverflow && (
        <div className="flex items-center justify-between gap-4 pt-1">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Scroll to see more
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canPrev}
              aria-label={`Previous ${label}`}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canNext}
              aria-label={`Next ${label}`}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
