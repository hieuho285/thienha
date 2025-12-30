import { useEffect, useRef, useState } from "react";

export const useIntersectionObserver = (options?: IntersectionObserverInit) => {
  const ref = useRef<HTMLElement | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(true);

  useEffect(() => {
    let target = ref.current;

    // If no ref attached → create top sentinel
    if (!target) {
      target = document.createElement("div");
      target.style.position = "absolute";
      target.style.top = "0";
      target.style.height = "1px";
      target.style.width = "1px";
      target.style.pointerEvents = "none";

      document.body.prepend(target);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0, ...options }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
      if (!ref.current) target?.remove();
    };
  }, [options]);

  return { ref, isIntersecting };
};
