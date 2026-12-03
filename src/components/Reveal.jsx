import { useEffect, useRef } from 'react';

export default function Reveal({ className, children, ...props }) {
  const target = useRef(null);

  useEffect(() => {
    const element = target.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || element.getBoundingClientRect().top < window.innerHeight) return;

    element.classList.add('awaiting-reveal');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.remove('awaiting-reveal');
      observer.disconnect();
    }, { rootMargin: '0px 0px -5% 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <section ref={target} className={`reveal ${className ?? ''}`} {...props}>{children}</section>;
}
