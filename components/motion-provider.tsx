'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    gsap.config({ nullTargetWarn: false });
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.82 });
    const cleanups: Array<() => void> = [];
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      gsap.to('.scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.35 },
      });

      gsap.fromTo('.site-header .brand, .desktop-nav a, .nav-join',
        { y: -12, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.045, ease: 'power3.out', delay: 0.1 },
      );
      gsap.fromTo('.hero-content > *',
        { y: 30, autoAlpha: 0, filter: 'blur(7px)' },
        { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.9, stagger: 0.13, ease: 'power3.out', delay: 0.2 },
      );
      gsap.fromTo('.dune-world-stage',
        { y: 30, autoAlpha: 0, scale: 0.9, rotateY: -12 },
        { y: 0, autoAlpha: 1, scale: 1, rotateY: 0, duration: 1.3, ease: 'power3.out', delay: 0.55 },
      );
      gsap.fromTo('.hero-bottom > span',
        { y: 14, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.1, ease: 'power2.out', delay: 0.9 },
      );
      gsap.fromTo('.page-hero-content > *',
        { y: 28, autoAlpha: 0, filter: 'blur(5px)' },
        { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.85, stagger: 0.14, ease: 'power3.out', delay: 0.14 },
      );
      gsap.fromTo('.page-hero-rule', { scaleX: 0 }, { scaleX: 1, duration: 1.1, delay: 0.3, ease: 'power3.inOut', transformOrigin: 'left center' });
      gsap.fromTo('.intro-rail-line',
        { scaleY: 0, transformOrigin: 'top center' },
        { scaleY: 1, duration: 1.1, ease: 'power2.inOut', scrollTrigger: { trigger: '.intro-section', start: 'top 70%', once: true } },
      );

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.fromTo(element,
          { y: 46, autoAlpha: 0, filter: 'blur(4px)' },
          { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.95, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } },
        );
      });

      gsap.utils.toArray<HTMLElement>('.event-card, .offer-card, .journal-card, .testimonial-card, .project-card, .archive-card, .person-card, .event-project-card, .winner-card').forEach((element, index) => {
        if (element.hasAttribute('data-reveal')) return;
        gsap.fromTo(element,
          { y: 34, autoAlpha: 0, rotateX: 5, transformPerspective: 900 },
          { y: 0, autoAlpha: 1, rotateX: 0, duration: 0.78, delay: (index % 4) * 0.075, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 93%', once: true } },
        );
      });

      gsap.utils.toArray<HTMLElement>('.section-heading h2, .intro-grid h2, .showcase-copy h2').forEach((heading) => {
        if (heading.closest('[data-reveal]')) return;
        gsap.fromTo(heading, { y: 35, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: heading, start: 'top 88%', once: true } });
      });

      gsap.to('.manifesto-bg', { yPercent: -9, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.manifesto-section', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('.footer-top > *', { y: 25, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.12, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.footer', start: 'top 90%', once: true } });

      gsap.utils.toArray<HTMLElement>('.event-card, .offer-card, .journal-card, .testimonial-card, .project-card, .archive-card, .person-card').forEach((card) => {
        const rotateX = gsap.quickTo(card, 'rotationX', { duration: 0.45, ease: 'power2.out' });
        const rotateY = gsap.quickTo(card, 'rotationY', { duration: 0.45, ease: 'power2.out' });
        const move = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return;
          const bounds = card.getBoundingClientRect();
          rotateX(((event.clientY - bounds.top) / bounds.height - 0.5) * -5);
          rotateY(((event.clientX - bounds.left) / bounds.width - 0.5) * 7);
        };
        const reset = () => { rotateX(0); rotateY(0); };
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', reset);
        cleanups.push(() => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', reset); });
      });

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
        gsap.to(element, { yPercent: -12, ease: 'none', scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      context.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
    // oxlint-disable-next-line react/exhaustive-effect-dependencies -- re-run animations on each route
  }, [pathname]);

  return <div className="scroll-progress" aria-hidden="true" />;
}
