import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

type SplitLineRevealTextProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "h1" | "p";
  delay?: number;
};

export function SplitLineRevealText({
  children,
  className = "",
  id,
  as = "h1",
  delay = 0
}: SplitLineRevealTextProps) {
  const textRef = useRef<HTMLHeadingElement | HTMLParagraphElement>(null);

  useEffect(() => {
    const element = textRef.current;

    if (!element) {
      return undefined;
    }

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotionQuery.matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      let split: SplitText | undefined;
      let tween: gsap.core.Tween | undefined;

      const buildReveal = () => {
        tween?.kill();
        split?.revert();

        split = SplitText.create(element, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line-reveal__line"
        });

        gsap.set(split.lines, { yPercent: 110, opacity: 0 });

        const revealVars = {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          delay,
          stagger: 0.12,
          ease: "power3.out"
        };

        if (element.getBoundingClientRect().top < window.innerHeight * 0.86) {
          tween = gsap.to(split.lines, revealVars);
          return;
        }

        tween = gsap.to(split.lines, {
          ...revealVars,
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            once: true
          }
        });
      };

      buildReveal();

      let lastWidth = element.offsetWidth;
      let resizeFrame = 0;
      const resizeObserver = new ResizeObserver(() => {
        window.cancelAnimationFrame(resizeFrame);
        resizeFrame = window.requestAnimationFrame(() => {
          const nextWidth = element.offsetWidth;

          if (Math.abs(nextWidth - lastWidth) < 1) {
            return;
          }

          lastWidth = nextWidth;
          buildReveal();
          ScrollTrigger.refresh();
        });
      });

      resizeObserver.observe(element);

      return () => {
        window.cancelAnimationFrame(resizeFrame);
        resizeObserver.disconnect();
        tween?.kill();
        split?.revert();
      };
    }, element);

    return () => context.revert();
  }, [children, delay]);

  if (as === "h1") {
    return (
      <h1 ref={textRef} id={id} className={`split-line-reveal ${className}`}>
        {children}
      </h1>
    );
  }

  if (as === "p") {
    return (
      <p ref={textRef} id={id} className={`split-line-reveal ${className}`}>
        {children}
      </p>
    );
  }

  return (
    <h1 ref={textRef} id={id} className={`split-line-reveal ${className}`}>
      {children}
    </h1>
  );
}
