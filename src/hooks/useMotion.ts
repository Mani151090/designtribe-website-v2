import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function usePageMotionReady() {
  useEffect(() => {
    const root = document.documentElement;

    if (prefersReducedMotion()) {
      root.classList.add("motion-reduced");
      return () => {
        root.classList.remove("motion-reduced");
      };
    }

    root.classList.add("motion-ready");
    return () => {
      root.classList.remove("motion-ready");
    };
  }, []);
}

export function useRevealOnView<TElement extends HTMLElement>() {
  const ref = useRef<TElement>(null);

  useLayoutEffect(() => {
    const element = ref.current

    if (!element) {
      return;
    }

    element.dataset.motionState = "revealed";
  }, []);

  return ref;
}

export function useSoftParallax(selector = "[data-parallax-speed]") {
  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion()) {
      return undefined;
    }

    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));

    if (elements.length === 0) {
      return undefined;
    }

    const media = gsap.matchMedia();

    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const animations = elements.map((element) => {
        const speed = Number(element.dataset.parallaxSpeed ?? "0.18");
        const offset = Math.max(8, Math.min(28, speed * 100));

        return gsap.fromTo(
          element,
          { y: offset },
          {
            y: -offset,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9
            }
          }
        );
      });

      return () => {
        animations.forEach((animation) => {
          animation.scrollTrigger?.kill();
          animation.kill();
        });
      };
    });

    return () => {
      media.revert();
    };
  }, [selector]);
}
