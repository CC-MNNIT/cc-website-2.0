'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function HeroOrbital() {
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stageElement = stage.current;
    const worldElement = world.current;
    if (!stageElement || !worldElement) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const context = gsap.context(() => {
      if (reduceMotion) return;

      gsap.to('.dune-world', { y: -12, duration: 5.5, ease: 'sine.inOut', repeat: -1, yoyo: true });
      gsap.to('.dune-orbit--outer', { rotation: '+=360', duration: 52, ease: 'none', repeat: -1 });
      gsap.to('.dune-orbit--inner', { rotation: '-=360', duration: 37, ease: 'none', repeat: -1 });
      gsap.to('.dune-spice-drift', { y: -18, x: 10, opacity: 0.2, duration: 4, stagger: 0.45, ease: 'sine.inOut', repeat: -1, yoyo: true });
    }, stageElement);

    const rotateY = gsap.quickTo(worldElement, 'rotationY', { duration: 0.8, ease: 'power3.out' });
    const rotateX = gsap.quickTo(worldElement, 'rotationX', { duration: 0.8, ease: 'power3.out' });
    const onPointerMove = (event: PointerEvent) => {
      if (reduceMotion || event.pointerType !== 'mouse') return;
      const bounds = stageElement.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      rotateY(x * 11);
      rotateX(y * -8);
    };
    const reset = () => { rotateY(0); rotateX(0); };
    stageElement.addEventListener('pointermove', onPointerMove);
    stageElement.addEventListener('pointerleave', reset);

    return () => {
      stageElement.removeEventListener('pointermove', onPointerMove);
      stageElement.removeEventListener('pointerleave', reset);
      context.revert();
    };
  }, []);

  return (
    <div className="dune-world-stage" ref={stage} aria-hidden="true">
      <div className="dune-world-halo" />
      <div className="dune-world" ref={world}>
        <div className="dune-world-sphere">
          <div className="dune-world-ridge dune-world-ridge--one" />
          <div className="dune-world-ridge dune-world-ridge--two" />
          <div className="dune-world-ridge dune-world-ridge--three" />
          <div className="dune-world-light" />
        </div>
        <div className="dune-orbit dune-orbit--outer"><span /></div>
        <div className="dune-orbit dune-orbit--inner"><span /></div>
        <span className="dune-spice-drift dune-spice-drift--one" />
        <span className="dune-spice-drift dune-spice-drift--two" />
        <span className="dune-spice-drift dune-spice-drift--three" />
        <span className="dune-spice-drift dune-spice-drift--four" />
      </div>
      <div className="dune-world-shadow" />
    </div>
  );
}
