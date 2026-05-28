import { useState, useEffect } from 'react';

/**
 * Returns true once the referenced element enters the viewport.
 * Disconnects the observer after first trigger (fire-once).
 */
export default function useIntersection(ref, threshold = 0.14) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return visible;
}
