import { useEffect, useRef } from 'react';

export function useScrollReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
            elements.forEach((el) => el.classList.add('visible'));
            if (entry.target.classList.contains('reveal') ||
                entry.target.classList.contains('reveal-left') ||
                entry.target.classList.contains('reveal-right') ||
                entry.target.classList.contains('reveal-scale')) {
              entry.target.classList.add('visible');
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const container = ref.current;
    if (container) {
      observer.observe(container);
      const children = container.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
      children.forEach((el) => observer.observe(el));
    }

    return () => observer.disconnect();
  }, []);

  return ref;
}

export function useCounter(end, duration = 2000, start = false) {
  const countRef = useRef(null);

  useEffect(() => {
    if (!start) return;
    const el = countRef.current;
    if (!el) return;

    let startTime = null;
    const startVal = 0;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * (end - startVal) + startVal).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [end, duration, start]);

  return countRef;
}
