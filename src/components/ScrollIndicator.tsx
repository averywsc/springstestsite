import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Sleek floating WSC overlay scrollbar that stays invisible at rest,
 * smoothly appears while scrolling (or hovering the right edge), and supports dragging.
 */
export function ScrollIndicator() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const [scrollable, setScrollable] = useState(false);
  const [thumbHeight, setThumbHeight] = useState(48);
  const [thumbTop, setThumbTop] = useState(8);
  const [dragging, setDragging] = useState(false);

  const hideTimerRef = useRef<number | null>(null);
  const hoveringRef = useRef(false);
  const dragStartYRef = useRef(0);
  const dragStartScrollRef = useRef(0);

  const PADDING = 8;

  const updateMetrics = useCallback(() => {
    const doc = document.documentElement;
    const scrollHeight = doc.scrollHeight;
    const clientHeight = window.innerHeight;
    const maxScroll = scrollHeight - clientHeight;

    if (maxScroll <= 12) {
      setScrollable(false);
      return;
    }

    setScrollable(true);
    const trackHeight = clientHeight - PADDING * 2;
    const calculatedThumb = Math.max(40, Math.min(140, (clientHeight / scrollHeight) * trackHeight));
    const scrollRatio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    const top = PADDING + scrollRatio * (trackHeight - calculatedThumb);

    setThumbHeight(calculatedThumb);
    setThumbTop(top);
  }, []);

  const scheduleHide = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      if (!hoveringRef.current) {
        setVisible(false);
      }
    }, 850);
  }, []);

  useEffect(() => {
    updateMetrics();
    const onScroll = () => {
      updateMetrics();
      setVisible(true);
      scheduleHide();
    };
    const onResize = () => updateMetrics();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    const ro = new ResizeObserver(() => updateMetrics());
    ro.observe(document.body);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      ro.disconnect();
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
    };
  }, [pathname, updateMetrics, scheduleHide]);

  useEffect(() => {
    if (!dragging) return;

    const onMove = (e: MouseEvent) => {
      const doc = document.documentElement;
      const clientHeight = window.innerHeight;
      const maxScroll = doc.scrollHeight - clientHeight;
      const trackTravel = clientHeight - PADDING * 2 - thumbHeight;
      if (trackTravel <= 0 || maxScroll <= 0) return;

      const deltaY = e.clientY - dragStartYRef.current;
      const nextScroll = dragStartScrollRef.current + (deltaY / trackTravel) * maxScroll;
      window.scrollTo({ top: nextScroll, behavior: 'instant' as ScrollBehavior });
    };

    const onUp = () => {
      setDragging(false);
      scheduleHide();
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [dragging, thumbHeight, scheduleHide]);

  if (!scrollable) return null;

  return (
    <div
      aria-hidden="true"
      onMouseEnter={() => {
        hoveringRef.current = true;
        setVisible(true);
        if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
      }}
      onMouseLeave={() => {
        hoveringRef.current = false;
        if (!dragging) scheduleHide();
      }}
      className="fixed top-0 right-0 bottom-0 z-[85] w-4 select-none hidden sm:block"
    >
      <div
        onMouseDown={(e) => {
          e.preventDefault();
          setDragging(true);
          setVisible(true);
          dragStartYRef.current = e.clientY;
          dragStartScrollRef.current = window.scrollY;
        }}
        style={{
          height: `${thumbHeight}px`,
          transform: `translate3d(0, ${thumbTop}px, 0)`,
        }}
        className={`absolute right-1.5 w-[6px] hover:w-[8px] rounded-full cursor-pointer transition-[opacity,width,background-color] duration-300 ease-out ${
          visible || dragging ? 'opacity-100' : 'opacity-0 pointer-events-none'
        } ${
          dragging
            ? 'bg-[#0B261A]/85 w-[8px]'
            : 'bg-[#0A6E3B]/65 hover:bg-[#0A6E3B]/85 shadow-[0_0_0_1px_rgba(249,250,247,0.35)]'
        }`}
      />
    </div>
  );
}
