import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const revealItems = el.querySelectorAll<HTMLElement>('[data-gsap-reveal]');
      revealItems.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 24, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 90%',
              end: 'top 48%',
              scrub: 0.55,
            },
          }
        );
      });

      const photoReveals = el.querySelectorAll<HTMLElement>('[data-gsap-photo-reveal]');
      photoReveals.forEach((photo) => {
        gsap.fromTo(
          photo,
          { y: 26, scale: 1.05, opacity: 0.35 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: photo,
              start: 'top 92%',
              end: 'top 42%',
              scrub: 0.65,
            },
          }
        );
      });

      const lineItems = el.querySelectorAll<HTMLElement>('[data-gsap-line]');
      lineItems.forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: 'left center',
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: line,
              start: 'top 90%',
              end: 'top 55%',
              scrub: 0.5,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [containerRef]);
}

interface ParallaxOptions {
  yDistance?: number;
  initialScale?: number;
  reverse?: boolean;
}

export function useParallaxImage(
  imageRef: RefObject<HTMLElement | null>,
  options: ParallaxOptions = {}
) {
  const { yDistance = 5, initialScale = 1.08, reverse = false } = options;

  useEffect(() => {
    const el = imageRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const fromY = reverse ? yDistance : -yDistance;
    const toY = reverse ? -yDistance : yDistance;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scale: initialScale, yPercent: fromY },
        {
          scale: Math.max(1, initialScale - 0.06),
          yPercent: toY,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [imageRef, yDistance, initialScale, reverse]);
}

export function useChapterScrollRef() {
  return useRef<HTMLElement | null>(null);
}
