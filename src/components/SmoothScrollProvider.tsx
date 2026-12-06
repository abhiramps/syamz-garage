import Lenis from 'lenis';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from 'react';

interface SmoothScrollContextValue {
  scrollToTarget: (target: string | number | HTMLElement) => void;
  setLocked: (locked: boolean) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTarget: () => {},
  setLocked: () => {},
});

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    const getHeaderOffset = () => (window.innerWidth < 640 ? 64 : 78);

    // Only run Lenis smooth-wheel on desktop fine-pointer devices.
    // Mobile touch devices use native OS hardware-accelerated momentum scrolling
    // with zero continuous requestAnimationFrame overhead.
    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReduced && !isCoarsePointer) {
      lenis = new Lenis({
        lerp: 0.12,
        smoothWheel: true,
        wheelMultiplier: 1,
        syncTouch: false,
      });

      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };

      rafId = window.requestAnimationFrame(raf);
    }

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') {
        e.preventDefault();
        document.body.style.overflowY = '';
        if (lenis) {
          lenis.start();
          lenis.scrollTo(0, { duration: 0.9, force: true });
        } else {
          window.scrollTo({
            top: 0,
            behavior: prefersReduced ? 'auto' : 'smooth',
          });
        }
        return;
      }
      const el = document.querySelector(href);
      if (el instanceof HTMLElement) {
        e.preventDefault();
        document.body.style.overflowY = '';
        const offset = getHeaderOffset();
        if (lenis) {
          lenis.start();
          lenis.scrollTo(el, {
            offset: -offset,
            duration: 0.95,
            force: true,
          });
        } else {
          const top = Math.max(
            0,
            el.getBoundingClientRect().top + window.scrollY - offset,
          );
          window.scrollTo({
            top,
            behavior: prefersReduced ? 'auto' : 'smooth',
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  const scrollToTarget = useCallback((target: string | number | HTMLElement) => {
    const lenis = lenisRef.current;
    const offset =
      typeof window !== 'undefined' && window.innerWidth < 640 ? 64 : 78;
    document.body.style.overflowY = '';
    if (lenis) {
      lenis.start();
      lenis.scrollTo(target, {
        offset: typeof target === 'number' ? 0 : -offset,
        duration: 0.95,
        force: true,
      });
      return;
    }
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior });
    } else {
      const el =
        typeof target === 'string' ? document.querySelector(target) : target;
      if (el instanceof HTMLElement) {
        const top = Math.max(
          0,
          el.getBoundingClientRect().top + window.scrollY - offset,
        );
        window.scrollTo({ top, behavior });
      }
    }
  }, []);

  const setLocked = useCallback((locked: boolean) => {
    const lenis = lenisRef.current;
    if (locked) {
      lenis?.stop();
      document.body.style.overflowY = 'hidden';
    } else {
      document.body.style.overflowY = '';
      lenis?.start();
    }
  }, []);

  const value = useMemo(
    () => ({ scrollToTarget, setLocked }),
    [scrollToTarget, setLocked],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}
