import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, ReactNode, Ref } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitLineRevealText } from "./SplitLineRevealText";
import {
  humanAiItems,
  humanIntroItems,
  processRows,
  processVisualImages,
  services,
  workItems
} from "../data/homeData";
import type {
  HumanAiItem,
  ProcessRow as ProcessRowType,
  Service,
  VisualImage,
  WorkItem,
  WorkVisualSequence
} from "../data/homeData";
import { usePageMotionReady, useRevealOnView, useSoftParallax } from "../hooks/useMotion";

gsap.registerPlugin(ScrollTrigger);

type SectionHeaderProps = {
  id: string;
  title: ReactNode;
  body: ReactNode;
  bodyClassName?: string;
};

type MotionProps = {
  motionClassName?: string;
  motionStyle?: CSSProperties;
};

type MotionSectionProps = {
  motionRef?: Ref<HTMLElement>;
};

type CinematicImageStackProps = {
  images: VisualImage[];
  eager?: boolean;
  cycleOnHover?: boolean;
};

function CinematicImageStack({ images, eager = false, cycleOnHover = false }: CinematicImageStackProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const stopCycle = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const startCycle = () => {
    if (
      !cycleOnHover ||
      images.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    stopCycle();
    setActiveIndex(0);
    intervalRef.current = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);
    }, 1100);
  };

  const resetCycle = () => {
    stopCycle();
    setActiveIndex(0);
  };

  useEffect(() => stopCycle, []);

  return (
    <div
      className={`cinematic-image-stack${cycleOnHover ? " cinematic-image-stack--cycle" : ""}`}
      aria-hidden="true"
      onMouseEnter={startCycle}
      onMouseLeave={resetCycle}
    >
      {images.map((image, index) => (
        <img
          key={image.src}
          className={`cinematic-image-stack__image${cycleOnHover && index === activeIndex ? " cinematic-image-stack__image--active" : ""}`}
          src={image.src}
          alt=""
          decoding="async"
          draggable={false}
          loading={eager && index === 0 ? "eager" : "lazy"}
          style={{ "--stack-index": index } as CSSProperties}
        />
      ))}
    </div>
  );
}

type ProcessVisualStackProps = {
  images: VisualImage[];
  activeIndex: number;
};

function ProcessVisualStack({ images, activeIndex }: ProcessVisualStackProps) {
  return (
    <div className="process-visual-stack" aria-hidden="true">
      {images.map((image, index) => (
        <img
          key={image.src}
          className={`process-visual-stack__image${index === activeIndex ? " process-visual-stack__image--active" : ""}`}
          src={image.src}
          alt=""
          decoding="async"
          draggable={false}
          loading={index === 0 ? "eager" : "lazy"}
        />
      ))}
    </div>
  );
}

export type ThemeMode = "light" | "dark";

export const containerClass = "mx-auto w-[min(1152px,calc(100vw-48px))] max-sm:w-[calc(100vw-32px)]";
const figmaAsset = (name: string) => `/assets/figma-home/${name}`;
const motionDelay = (delay: string) => ({ "--motion-delay": delay } as CSSProperties);
const processRailHeights = [98, 244, 390, 536];
const heroVideoSrc = figmaAsset("hero-video-placeholder.mp4");
const clientLogoSetHoldMs = 2600;
const clientLogoCellStepMs = 930;
const clientLogoCellTransitionMs = 1500;
const clientLogoCellWipeMs = clientLogoCellTransitionMs / 2;
const clientLogoCellCount = 15;
const clientLogoSetTransitionMs = clientLogoCellStepMs * (clientLogoCellCount - 1) + clientLogoCellTransitionMs;
const industrySetHoldMs = 4600;
const industryCellTransitionMs = 1500;
const industryCellWipeMs = industryCellTransitionMs / 2;
const industryCellStepMs = 420;
const industryVisibleCellCount = 6;
const industrySetTransitionMs = industryCellStepMs * (industryVisibleCellCount - 1) + industryCellTransitionMs;
const humanAiBentoTiles = [
  { id: "organic", className: "human-ai-bento-tile--organic", src: figmaAsset("human-ai-bento/01-organic.jpg") },
  { id: "code", className: "human-ai-bento-tile--code", src: figmaAsset("human-ai-bento/02-code.jpg") },
  { id: "retail", className: "human-ai-bento-tile--retail", src: figmaAsset("human-ai-bento/03-retail-security.jpg") },
  { id: "parcels", className: "human-ai-bento-tile--parcels", src: figmaAsset("human-ai-bento/04-parcels.jpg") },
  { id: "feature", className: "human-ai-bento-tile--feature", src: figmaAsset("human-ai-bento/05-guided-ai.jpg"), label: "Guided by Humans.\nPowered by AI." },
  { id: "atm", className: "human-ai-bento-tile--atm", src: figmaAsset("human-ai-bento/06-atm.jpg") },
  { id: "writing", className: "human-ai-bento-tile--writing", src: figmaAsset("human-ai-bento/07-writing.jpg") },
  { id: "locker", className: "human-ai-bento-tile--locker", src: figmaAsset("human-ai-bento/08-package-locker.jpg") }
] as const;
const workSequenceHoldMs = 1100;
const workSequenceTransitionMs = 700;
const workSequenceStepMs = workSequenceHoldMs + workSequenceTransitionMs;

const themeAssets = {
  light: {
    headerLogo: figmaAsset("dt-logo.svg"),
    footerLogo: figmaAsset("footer-logo.svg"),
    navCollapsed: figmaAsset("nav-menu-white-collapsed.svg"),
    navExpanded: figmaAsset("nav-menu-white.svg"),
    sunIcon: figmaAsset("theme-light-sun.svg"),
    toggle: figmaAsset("theme-light-toggle.svg"),
    moonIcon: figmaAsset("theme-light-moon.svg")
  },
  dark: {
    headerLogo: figmaAsset("dt-logo-dark.svg"),
    footerLogo: figmaAsset("footer-logo-dark.svg"),
    navCollapsed: figmaAsset("nav-menu-black-collapsed.svg"),
    navExpanded: figmaAsset("nav-menu-black.svg"),
    sunIcon: figmaAsset("theme-dark-sun.svg"),
    toggle: figmaAsset("theme-dark-toggle.svg"),
    moonIcon: figmaAsset("theme-dark-moon.svg")
  }
} as const;

type TrustedLogo = {
  src: Record<ThemeMode, string>;
  alt: string;
};

type IndustryItem = {
  src: Record<ThemeMode, string>;
  label: string;
};

type CenterWipePhase = "idle" | "out" | "in";

const trustedLogoAsset = (setName: string, fileName: string) => figmaAsset("client-logos/" + setName + "/" + fileName);

const trustedLogo = (
  lightSetName: string,
  lightFileName: string,
  alt: string,
  darkSetName = lightSetName,
  darkFileName = lightFileName
): TrustedLogo => ({
  src: {
    light: trustedLogoAsset(lightSetName, lightFileName),
    dark: trustedLogoAsset(darkSetName, darkFileName)
  },
  alt
});

const trustedLogoSets: TrustedLogo[][] = [
  [
    trustedLogo("set-1", "SymphonyAI.svg", "SymphonyAI", "set-6"),
    trustedLogo("set-1", "PB.svg", "Pitney Bowes", "set-6"),
    trustedLogo("set-1", "Prometric.svg", "Prometric", "set-6"),
    trustedLogo("set-1", "DN.svg", "Diebold Nixdorf", "set-6"),
    trustedLogo("set-1", "Integritty.svg", "Integritty", "set-6"),
    trustedLogo("set-1", "WareIQ.svg", "WareIQ", "set-6"),
    trustedLogo("set-1", "Absolute.svg", "Absolute", "set-6"),
    trustedLogo("set-1", "GIZ.svg", "GIZ", "set-6"),
    trustedLogo("set-1", "Lybrate.svg", "Lybrate", "set-6"),
    trustedLogo("set-1", "KMG.svg", "KMG", "set-6"),
    trustedLogo("set-1", "Safebay.svg", "Safebay", "set-6"),
    trustedLogo("set-1", "Enphase.svg", "Enphase", "set-6"),
    trustedLogo("set-1", "Vitran.svg", "Vitran.ai", "set-6"),
    trustedLogo("set-1", "AC.svg", "Asian Corporation", "set-6"),
    trustedLogo("set-1", "GreenStory.svg", "GreenStory", "set-6")
  ],
  [
    trustedLogo("set-2", "Gutenberg.svg", "Gutenberg", "set-7"),
    trustedLogo("set-2", "FFC.svg", "Future Food Cast", "set-7"),
    trustedLogo("set-2", "Gatefm.svg", "GateFM", "set-7"),
    trustedLogo("set-2", "NFTK.svg", "NFT Kreator", "set-7"),
    trustedLogo("set-2", "CoFrsh.svg", "CoFrsh", "set-7"),
    trustedLogo("set-2", "Biodiversity.svg", "Biodiversity", "set-7"),
    trustedLogo("set-2", "CURD.svg", "CURD", "set-7"),
    trustedLogo("set-2", "CT.svg", "Crosstower", "set-7"),
    trustedLogo("set-2", "Kreatoverse.svg", "Kreatoverse", "set-7"),
    trustedLogo("set-2", "Fulton.svg", "Fulton County", "set-7"),
    trustedLogo("set-2", "SymphonyAI.svg", "SymphonyAI", "set-7"),
    trustedLogo("set-2", "PB.svg", "Pitney Bowes", "set-7"),
    trustedLogo("set-2", "Prometric.svg", "Prometric", "set-7"),
    trustedLogo("set-2", "DN.svg", "Diebold Nixdorf", "set-7"),
    trustedLogo("set-2", "Integritty.svg", "Integritty", "set-7")
  ],
  [
    trustedLogo("set-3", "WareIQ.svg", "WareIQ", "set-8"),
    trustedLogo("set-3", "Absolute.svg", "Absolute", "set-8"),
    trustedLogo("set-3", "GIZ.svg", "GIZ", "set-8"),
    trustedLogo("set-3", "Lybrate.svg", "Lybrate", "set-8"),
    trustedLogo("set-3", "KMG.svg", "KMG", "set-8"),
    trustedLogo("set-3", "Safebay.svg", "Safebay", "set-8"),
    trustedLogo("set-3", "Enphase.svg", "Enphase", "set-8"),
    trustedLogo("set-3", "Vitran.svg", "Vitran.ai", "set-8"),
    trustedLogo("set-3", "AC.svg", "Asian Corporation", "set-8"),
    trustedLogo("set-3", "GreenStory.svg", "GreenStory", "set-8"),
    trustedLogo("set-3", "Gutenberg.svg", "Gutenberg", "set-8"),
    trustedLogo("set-3", "FFC.svg", "Future Food Cast", "set-8"),
    trustedLogo("set-3", "Gatefm.svg", "GateFM", "set-8"),
    trustedLogo("set-3", "NFTK.svg", "NFT Kreator", "set-8"),
    trustedLogo("set-3", "CoFrsh.svg", "CoFrsh", "set-8")
  ],
  [
    trustedLogo("set-4", "Biodiversity.svg", "Biodiversity", "set-9"),
    trustedLogo("set-4", "CURD.svg", "CURD", "set-9"),
    trustedLogo("set-4", "CT.svg", "Crosstower", "set-9"),
    trustedLogo("set-4", "Kreatoverse.svg", "Kreatoverse", "set-9"),
    trustedLogo("set-4", "Fulton.svg", "Fulton County", "set-9"),
    trustedLogo("set-4", "SymphonyAI.svg", "SymphonyAI", "set-9"),
    trustedLogo("set-4", "PB.svg", "Pitney Bowes", "set-9"),
    trustedLogo("set-4", "Prometric.svg", "Prometric", "set-9"),
    trustedLogo("set-4", "DN.svg", "Diebold Nixdorf", "set-9"),
    trustedLogo("set-4", "Integritty.svg", "Integritty", "set-9"),
    trustedLogo("set-4", "WareIQ.svg", "WareIQ", "set-9"),
    trustedLogo("set-4", "Absolute.svg", "Absolute", "set-9"),
    trustedLogo("set-4", "GIZ.svg", "GIZ", "set-9"),
    trustedLogo("set-4", "Lybrate.svg", "Lybrate", "set-9"),
    trustedLogo("set-4", "KMG.svg", "KMG", "set-9")
  ],
  [
    trustedLogo("set-5", "Safebay.svg", "Safebay", "set-10"),
    trustedLogo("set-5", "Enphase.svg", "Enphase", "set-10"),
    trustedLogo("set-5", "Vitran.svg", "Vitran.ai", "set-10"),
    trustedLogo("set-5", "AC.svg", "Asian Corporation", "set-10"),
    trustedLogo("set-5", "GreenStory.svg", "GreenStory", "set-10"),
    trustedLogo("set-5", "Gutenberg.svg", "Gutenberg", "set-10"),
    trustedLogo("set-5", "FFC.svg", "Future Food Cast", "set-10"),
    trustedLogo("set-5", "Gatefm.svg", "GateFM", "set-10"),
    trustedLogo("set-5", "NFTK.svg", "NFT Kreator", "set-10"),
    trustedLogo("set-5", "CoFrsh.svg", "CoFrsh", "set-10"),
    trustedLogo("set-5", "Biodiversity.svg", "Biodiversity", "set-10"),
    trustedLogo("set-5", "CURD.svg", "CURD", "set-10"),
    trustedLogo("set-5", "CT.svg", "Crosstower", "set-10"),
    trustedLogo("set-5", "Kreatoverse.svg", "Kreatoverse", "set-10"),
    trustedLogo("set-5", "Fulton.svg", "Fulton County", "set-10")
  ]
];

const industryAsset = (fileName: string) => figmaAsset(`industries/${fileName}`);

const industryLogo = (fileName: string, label: string): IndustryItem => ({
  src: { light: industryAsset(fileName), dark: industryAsset(fileName) },
  label
});

const industrySets: IndustryItem[][] = [
  [
    industryLogo("agriculture-farming.svg", "Agriculture & Farming"),
    industryLogo("artificial-intelligence.svg", "Artificial Intelligence"),
    industryLogo("banking-finance.svg", "Banking & Finance"),
    industryLogo("clean-energy.svg", "Clean Energy"),
    industryLogo("e-com-logistics.svg", "E-com & Logistics"),
    industryLogo("ed-tech.svg", "Ed-Tech")
  ],
  [
    industryLogo("food-beverage.svg", "Food & Beverage"),
    industryLogo("retail-distribution.svg", "Retail & Distribution"),
    industryLogo("sap.svg", "SAP"),
    industryLogo("shipping-mailing.svg", "Shipping & Mailing"),
    industryLogo("sustainability.svg", "Sustainability"),
    industryLogo("web3-ai-tech.svg", "Web3 & AI Tech")
  ]
];

function HeaderLogo({ theme }: { theme: ThemeMode }) {
  return (
    <img
      className="h-[54px] w-[202.145px]"
      src={themeAssets[theme].headerLogo}
      alt="Design Tribe"
    />
  );
}

function ThemeControls({ theme, onToggle }: { theme: ThemeMode; onToggle: () => void }) {
  const isDark = theme === "dark";

  return (
    <button
      className="theme-toggle-button flex items-center gap-2"
      type="button"
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      aria-pressed={isDark}
      onClick={onToggle}
    >
      <img className="size-6" src={themeAssets[theme].sunIcon} alt="" aria-hidden="true" />
      <img className="h-6 w-12" src={themeAssets[theme].toggle} alt="" aria-hidden="true" />
      <img className="size-6" src={themeAssets[theme].moonIcon} alt="" aria-hidden="true" />
    </button>
  );
}

function ClientLogoCell({
  logo,
  theme,
  sequenceIndex
}: {
  logo: TrustedLogo;
  theme: ThemeMode;
  sequenceIndex: number;
}) {
  const [currentLogo, setCurrentLogo] = useState(logo);
  const [wipePhase, setWipePhase] = useState<CenterWipePhase>("idle");

  useEffect(() => {
    if (currentLogo.src[theme] === logo.src[theme]) {
      return undefined;
    }

    const startDelay = sequenceIndex * clientLogoCellStepMs;
    const timers = [
      window.setTimeout(() => setWipePhase("out"), startDelay),
      window.setTimeout(() => {
        setCurrentLogo(logo);
        setWipePhase("in");
      }, startDelay + clientLogoCellWipeMs),
      window.setTimeout(() => setWipePhase("idle"), startDelay + clientLogoCellTransitionMs)
    ];

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [currentLogo, logo, sequenceIndex, theme]);

  return (
    <div className="trusted-logo-cell">
      <span className="client-logo-frame">
        <span className={`client-logo-layer client-logo-layer--${wipePhase === "idle" ? "current" : wipePhase}`}>
          <img className="client-logo-image" src={currentLogo.src[theme]} alt={currentLogo.alt} draggable={false} />
        </span>
      </span>
    </div>
  );
}

export function ClientLogoStrip({ theme }: { theme: ThemeMode }) {
  const [activeLogoSetIndex, setActiveLogoSetIndex] = useState(0);
  const [isLogoTransitioning, setIsLogoTransitioning] = useState(false);
  const [isLogoPaused, setIsLogoPaused] = useState(false);
  const activeLogoSet = trustedLogoSets[activeLogoSetIndex];
  const canRotateLogos = trustedLogoSets.length > 1;

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!canRotateLogos || reducedMotionQuery.matches || isLogoPaused || isLogoTransitioning) {
      return undefined;
    }

    const rotationTimer = window.setTimeout(() => {
      setActiveLogoSetIndex((currentIndex) => (currentIndex + 1) % trustedLogoSets.length);
      setIsLogoTransitioning(true);
    }, clientLogoSetHoldMs);

    return () => window.clearTimeout(rotationTimer);
  }, [activeLogoSetIndex, canRotateLogos, isLogoPaused, isLogoTransitioning]);

  useEffect(() => {
    if (!isLogoTransitioning) {
      return undefined;
    }

    const transitionTimer = window.setTimeout(() => {
      setIsLogoTransitioning(false);
    }, clientLogoSetTransitionMs);

    return () => window.clearTimeout(transitionTimer);
  }, [isLogoTransitioning]);

  return (
    <div
      className={`motion-trusted-strip trusted-logo-strip${isLogoPaused ? " is-paused" : ""}`}
      aria-label="Trusted company logos"
      onMouseEnter={() => setIsLogoPaused(true)}
      onMouseMove={() => setIsLogoPaused(true)}
      onMouseLeave={() => setIsLogoPaused(false)}
      onFocus={() => setIsLogoPaused(true)}
      onBlur={() => setIsLogoPaused(false)}
    >
      {activeLogoSet.map((logo, index) => (
        <ClientLogoCell
          key={index}
          logo={logo}
          theme={theme}
          sequenceIndex={index}
        />
      ))}
    </div>
  );
}

export function BottomFloatingNav({ theme, onToggleTheme }: { theme: ThemeMode; onToggleTheme: () => void }) {
  const navRef = useRef<HTMLElement | null>(null);
  const scrollStopTimerRef = useRef<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-site-header]");

    if (!header) {
      return undefined;
    }

    const clearScrollStopTimer = () => {
      if (scrollStopTimerRef.current !== null) {
        window.clearTimeout(scrollStopTimerRef.current);
        scrollStopTimerRef.current = null;
      }
    };

    const updateVisibility = () => {
      const headerBottom = header.getBoundingClientRect().bottom;
      const nextVisible = headerBottom <= 0;
      setIsVisible(nextVisible);

      if (!nextVisible) {
        clearScrollStopTimer();
        setIsExpanded(false);
        setIsScrolling(false);
      }
    };

    const handleScroll = () => {
      const headerBottom = header.getBoundingClientRect().bottom;
      const nextVisible = headerBottom <= 0;
      setIsVisible(nextVisible);

      if (!nextVisible) {
        clearScrollStopTimer();
        setIsExpanded(false);
        setIsScrolling(false);
        return;
      }

      setIsExpanded(false);
      setIsScrolling(true);
      clearScrollStopTimer();
      scrollStopTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
        scrollStopTimerRef.current = null;
      }, 800);
    };

    updateVisibility();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      clearScrollStopTimer();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) {
      return undefined;
    }

    const nav = navRef.current;
    const canHover = window.matchMedia("(hover: hover)").matches;

    if (!nav || !canHover) {
      return undefined;
    }

    const proximity = 130;
    const handlePointerMove = (event: PointerEvent) => {
      const rect = nav.getBoundingClientRect();
      const dx = Math.max(rect.left - event.clientX, 0, event.clientX - rect.right);
      const dy = Math.max(rect.top - event.clientY, 0, event.clientY - rect.bottom);
      setIsExpanded(Math.hypot(dx, dy) < proximity);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [isVisible]);

  useEffect(() => {
    if (!isExpanded) {
      return undefined;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const nav = navRef.current;
      if (nav && !nav.contains(event.target as Node)) {
        setIsExpanded(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [isExpanded]);

  const handleTouchCollapsedToggle = () => {
    if (window.matchMedia("(hover: none)").matches && isVisible && !isExpanded) {
      setIsExpanded(true);
    }
  };

  return (
    <nav
      ref={navRef}
      className={`bottom-floating-nav${isVisible ? " is-visible" : ""}${isExpanded ? " is-expanded" : ""}${isScrolling ? " is-scrolling" : ""}`}
      aria-label="Floating navigation"
      aria-hidden={!isVisible}
      onClick={handleTouchCollapsedToggle}
      onFocus={() => setIsExpanded(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsExpanded(false);
        }
      }}
    >
      <img
        className="bottom-floating-nav__collapsed-shell"
        src={themeAssets[theme].navCollapsed}
        alt=""
        aria-hidden="true"
      />
      <div className="bottom-floating-nav__expanded-shell-wrap" aria-hidden={!isExpanded}>
        <img
          className="bottom-floating-nav__expanded-shell"
          src={themeAssets[theme].navExpanded}
          alt=""
          aria-hidden="true"
        />
        <div className="bottom-floating-nav__hitareas">
          <a className="bottom-floating-nav__hitarea bottom-floating-nav__hitarea--brand" href="/" aria-label="Design Tribe home" />
          <a className="bottom-floating-nav__hitarea bottom-floating-nav__hitarea--services" href="/services/branding" aria-label="Services" />
          <a className="bottom-floating-nav__hitarea bottom-floating-nav__hitarea--work" href="/#work" aria-label="Work" />
          <a className="bottom-floating-nav__hitarea bottom-floating-nav__hitarea--about" href="/#about" aria-label="About Us" />
          <button
            type="button"
            className="bottom-floating-nav__hitarea bottom-floating-nav__hitarea--theme"
            onPointerDown={(event) => {
              event.preventDefault();
              event.stopPropagation();
            }}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onToggleTheme();
            }}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
          />
          <a className="bottom-floating-nav__hitarea bottom-floating-nav__hitarea--cta" href="/#contact" aria-label="Get Started" />
        </div>
      </div>
    </nav>
  );
}

export function Header({ theme, onToggleTheme }: { theme: ThemeMode; onToggleTheme: () => void }) {
  return (
    <header className="site-header motion-fade-down h-[54px]" data-site-header data-motion-on-load="fade-down">
      <div className={`${containerClass} relative h-[54px]`}>
        <a className="absolute left-0 top-0 block h-[54px] w-[202.145px]" href="/" aria-label="Design Tribe home">
          <HeaderLogo theme={theme} />
        </a>
        <nav
          className="site-nav absolute left-[453px] top-0 hidden items-start justify-center text-sm font-medium leading-[21.7px] tracking-[-0.02em] lg:flex"
          aria-label="Primary navigation"
        >
          <a className="p-4" href="/services/branding">Services</a>
          <a className="p-4" href="/#work">Work</a>
          <a className="p-4" href="/#about">About Us</a>
        </nav>
        <div className="absolute left-[868px] top-0 hidden h-[54px] items-center px-4 py-[15px] lg:flex">
          <ThemeControls theme={theme} onToggle={onToggleTheme} />
        </div>
        <a
          className="header-cta absolute right-0 top-2 inline-flex items-center justify-center px-6 py-2 text-sm font-medium leading-[21.7px] tracking-[-0.02em]"
          href="/#contact"
        >
          Get Started
        </a>
      </div>
    </header>
  );
}

function SectionHeader({ id, title, body, bodyClassName = "section-copy" }: SectionHeaderProps) {
  return (
    <div className="motion-fade-up">
      <h2
        id={id}
        className="section-title m-0 w-[536px] max-w-full text-[40px] font-normal leading-[50px] tracking-[-0.02em] max-sm:text-[31px] max-sm:leading-[39px]"
      >
        {title}
      </h2>
      <p className={`mt-4 w-[536px] max-w-full whitespace-pre-line text-base font-normal leading-[24.8px] tracking-[-0.02em] ${bodyClassName}`}>
        {body}
      </p>
    </div>
  );
}

function ServiceCard({ title, copy, visualImages = [], motionClassName = "", motionStyle }: Service & MotionProps) {
  const serviceHref = title === "Branding" ? "/services/branding" : title === "Rebranding" ? "/services/rebranding" : undefined;
  const card = (
    <article
      className={`${motionClassName} service-card w-[536px] max-w-full shrink-0`}
      style={motionStyle}
    >
      <h3 className="card-title m-0 w-full text-[32px] font-normal leading-10 tracking-[-0.02em] max-sm:text-2xl">
        {title}
      </h3>
      <p className="card-copy mt-2 w-full whitespace-pre-line text-base font-normal leading-[24.8px] tracking-[-0.02em]">{copy}</p>
      <div className="visual-panel visual-panel--image-stack mt-4 h-[536px] w-full max-md:h-[360px]" data-parallax-speed="0.14" aria-hidden="true">
        {visualImages.length > 0 ? <CinematicImageStack images={visualImages} cycleOnHover /> : null}
      </div>
    </article>
  );

  return serviceHref ? (
    <a className="service-card-link block no-underline" href={serviceHref}>
      {card}
    </a>
  ) : card;
}

function HumanIntroCard({ iconSrc, title, copy, motionClassName = "", motionStyle }: HumanAiItem & MotionProps) {
  return (
    <article className={`${motionClassName} human-intro-card w-[536px] max-w-full`} style={motionStyle}>
      <h2 className="theme-title m-0 flex items-center gap-4 text-[32px] font-normal leading-10 tracking-[-0.02em] max-sm:text-2xl">
        {iconSrc ? (
          <img className="theme-icon h-10 w-9 shrink-0" src={iconSrc} alt="" aria-hidden="true" />
        ) : null}
        <span className="human-intro-title-text" data-human-ai-intro-title={title}>{title}</span>
      </h2>
      <p className="theme-copy ml-[52px] mt-4 text-base font-normal leading-[24.8px] tracking-[-0.02em] max-sm:ml-0">{copy}</p>
    </article>
  );
}

function HumanAiCard({ iconSrc, title, copy, motionClassName = "", motionStyle }: HumanAiItem & MotionProps) {
  return (
    <article
      className={`${motionClassName} w-[536px] max-w-full shrink-0`}
      style={motionStyle}
    >
      <h3 className="panel-title m-0 flex items-center gap-[18px] text-2xl font-normal leading-[30px] tracking-[-0.02em]">
        {iconSrc ? <img className="theme-icon size-6 shrink-0" src={iconSrc} alt="" aria-hidden="true" /> : null}
        {title}
      </h3>
      <p className="mt-2 text-base font-normal leading-[24.8px] tracking-[-0.02em] text-[var(--text-secondary)]">{copy}</p>
    </article>
  );
}

function HumanAiBentoSection({ motionRef }: MotionSectionProps) {
  const galleryWrapRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const handoffRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const galleryWrap = galleryWrapRef.current;
    const gallery = galleryRef.current;
    const copy = copyRef.current;
    const handoff = handoffRef.current;

    if (!galleryWrap || !gallery || !copy || !handoff) {
      return;
    }

    const context = gsap.context(() => {
      const matchMedia = gsap.matchMedia();

      matchMedia.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const tiles = gsap.utils.toArray<HTMLElement>(".human-ai-bento-tile", gallery);
        const revealItems = gsap.utils.toArray<HTMLElement>(".human-ai-copy-reveal", copy);
        const featureTile = gallery.querySelector<HTMLElement>(".human-ai-bento-tile--feature");
        const guidedSource = document.querySelector<HTMLElement>("[data-human-ai-intro-title=\"Guided by Humans.\"]");
        const poweredSource = document.querySelector<HTMLElement>("[data-human-ai-intro-title=\"Powered by AI.\"]");
        const guidedHandoff = handoff.querySelector<HTMLElement>("[data-handoff-line=\"guided\"]");
        const poweredHandoff = handoff.querySelector<HTMLElement>("[data-handoff-line=\"powered\"]");
        const introSourceElements = Array.from(
          document.querySelectorAll<HTMLElement>(".human-intro-card .theme-title, .human-intro-card .theme-copy")
        );

        if (!featureTile) {
          return undefined;
        }

        const featureScale = () => {
          return Math.max(window.innerWidth / featureTile.offsetWidth, window.innerHeight / featureTile.offsetHeight) * 1.02;
        };
        const galleryLeft = () => (window.innerWidth - gallery.offsetWidth) / 2;
        const galleryTop = () => (window.innerHeight - gallery.offsetHeight) / 2;
        const featureLocalCenterX = () => featureTile.offsetLeft + featureTile.offsetWidth / 2;
        const featureLocalCenterY = () => featureTile.offsetTop + featureTile.offsetHeight / 2;
        const galleryTargetX = () => window.innerWidth / 2 - galleryLeft() - featureLocalCenterX() * featureScale();
        const galleryTargetY = () => window.innerHeight / 2 - galleryTop() - featureLocalCenterY() * featureScale();

        gsap.set(gallery, { transformOrigin: "0 0", force3D: true });
        gsap.set(tiles, { transformOrigin: "50% 50%", force3D: true });
        gsap.set(revealItems, { opacity: 0, y: 28 });
        gsap.set(handoff, { autoAlpha: 0 });
        let handoffTrigger: ReturnType<typeof ScrollTrigger.create> | undefined;

        if (guidedSource && poweredSource && guidedHandoff && poweredHandoff) {
          const clamp01 = gsap.utils.clamp(0, 1);
          const easeProgress = gsap.parseEase("power2.inOut");
          const getStartColor = () => {
            const homepage = document.querySelector<HTMLElement>(".homepage");
            return getComputedStyle(homepage ?? document.documentElement).getPropertyValue("--text-primary").trim() || "#0f0f0f";
          };

          const renderHandoff = (rawProgress: number, isActive: boolean) => {
            const progress = clamp01(rawProgress);
            const eased = easeProgress(progress);
            const fontSize = 32;
            const lineHeight = 40;
            const colorProgress = clamp01((progress - 0.54) / 0.36);
            const color = gsap.utils.interpolate(getStartColor(), "#ffffff", colorProgress);
            const isMoving = progress > 0.001;
            const overlayAlpha = isActive && isMoving ? 1 : 0;
            const sourceVisibility = isActive ? (isMoving ? 0 : 1) : 1;
            const blockTop = window.innerHeight / 2 - lineHeight;

            gsap.set([guidedHandoff, poweredHandoff], {
              color,
              fontSize,
              lineHeight: lineHeight + "px"
            });

            const placeLine = (line: HTMLElement, source: HTMLElement, targetTop: number) => {
              const rect = source.getBoundingClientRect();
              const targetX = window.innerWidth / 2 - line.offsetWidth / 2;
              const x = gsap.utils.interpolate(rect.left, targetX, eased);
              const y = gsap.utils.interpolate(rect.top, targetTop, eased);
              gsap.set(line, { x, y });
            };

            placeLine(guidedHandoff, guidedSource, blockTop);
            placeLine(poweredHandoff, poweredSource, blockTop + lineHeight);
            gsap.set(handoff, { autoAlpha: overlayAlpha });
            gsap.set(introSourceElements, { autoAlpha: sourceVisibility });
          };

          handoffTrigger = ScrollTrigger.create({
            trigger: galleryWrap,
            start: "top 72%",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
            onRefresh: (self) => renderHandoff(self.progress, self.isActive),
            onUpdate: (self) => renderHandoff(self.progress, self.isActive),
            onLeave: () => {
              gsap.set(handoff, { autoAlpha: 1, scale: 1 });
              gsap.set(introSourceElements, { autoAlpha: 0 });
            },
            onLeaveBack: () => {
              gsap.set(handoff, { autoAlpha: 0 });
              gsap.set(introSourceElements, { autoAlpha: 1 });
            }
          });
        }

        const galleryTimeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: galleryWrap,
            start: "top top",
            end: "+=165%",
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              if (self.progress > 0 && (!self.isActive || self.progress >= 0.9)) {
                gsap.set(handoff, { autoAlpha: 0, scale: 1.06 });
              }
            },
            onEnter: () => gsap.set(handoff, { autoAlpha: 1, scale: 1 }),
            onEnterBack: () => gsap.set(handoff, { autoAlpha: 1, scale: 1 }),
            onLeave: () => gsap.set(handoff, { autoAlpha: 0, scale: 1.06 })
          }
        });

        galleryTimeline.to(
          gallery,
          {
            x: galleryTargetX,
            y: galleryTargetY,
            scale: featureScale,
            duration: 1
          },
          0
        );

        galleryTimeline.fromTo(
          handoff,
          { autoAlpha: 1, scale: 1 },
          {
            scale: 1.06,
            duration: 0.82,
            immediateRender: false,
            transformOrigin: "50% 50%"
          },
          0
        );

        galleryTimeline.to(
          handoff,
          {
            autoAlpha: 0,
            duration: 0.18,
            immediateRender: false
          },
          0.82
        );

        gsap.to(revealItems, {
          opacity: 1,
          y: 0,
          duration: 0.36,
          ease: "power2.out",
          stagger: 0.055,
          scrollTrigger: {
            trigger: copy,
            start: "top 82%",
            end: "top 48%",
            scrub: true
          }
        });

        requestAnimationFrame(() => ScrollTrigger.refresh());

        return () => {
          handoffTrigger?.kill();
          gsap.set([handoff, gallery, ...tiles, ...revealItems], { clearProps: "all" });
          gsap.set(introSourceElements, { clearProps: "opacity,visibility" });
        };
      });

      return () => matchMedia.revert();
    }, galleryWrap);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={motionRef}
      className={`${containerClass} human-ai-scroll-section mt-[240px] max-md:mt-24`}
      aria-labelledby="human-ai-title"
      data-motion-reveal="human-ai"
      data-motion-state="idle"
    >
      <div ref={handoffRef} className="human-ai-title-handoff" aria-hidden="true">
        <span className="human-ai-title-handoff-line" data-handoff-line="guided">Guided by Humans.</span>
        <span className="human-ai-title-handoff-line" data-handoff-line="powered">Powered by AI.</span>
      </div>

      <div ref={galleryWrapRef} className="human-ai-bento-wrap">
        <div ref={galleryRef} className="human-ai-bento-gallery" aria-hidden="true">
          {humanAiBentoTiles.map((tile) => (
            <div key={tile.src} className={`human-ai-bento-tile ${tile.className}`} data-bento-tile={tile.id}>
              <img src={tile.src} alt="" draggable={false} loading="eager" decoding="async" fetchPriority="high" />
            </div>
          ))}
        </div>
      </div>

      <div ref={copyRef} className="human-ai-copy mt-20 max-md:mt-14">
        <h2
          id="human-ai-title"
          className="section-title human-ai-copy-reveal m-0 w-[536px] max-w-full text-[40px] font-normal leading-[50px] tracking-[-0.02em] max-sm:text-[31px] max-sm:leading-[39px]"
        >
          AI can do remarkable things.
        </h2>
        <p className="human-ai-copy-reveal mt-4 w-[536px] max-w-full text-base font-normal leading-[24.8px] tracking-[-0.02em] text-[var(--text-secondary)]">
          We have spent more time thinking about AI and design than most studios — because we design AI products ourselves, and because we have watched AI tools reshape the craft we love. Our conclusion is this: AI is a powerful instrument in skilled hands. In the wrong hands, it is a very efficient way to produce mediocre work at scale.
        </p>
        <div className="mt-20 grid grid-cols-2 gap-x-20 gap-y-20 max-md:mt-14 max-md:grid-cols-1 max-md:gap-10">
          {humanAiItems.map((item, index) => (
            <HumanAiCard
              key={item.title}
              {...item}
              motionClassName="human-ai-copy-reveal"
              motionStyle={motionDelay(`${240 + index * 70}ms`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type ProcessRowProps = ProcessRowType & MotionProps & {
  isActive?: boolean;
  onSelect?: () => void;
};

function ProcessRow({ number, title, copy, isActive = false, onSelect, motionClassName = "", motionStyle }: ProcessRowProps) {
  return (
    <article
      className={`${motionClassName} process-row relative`}
      style={motionStyle}
    >
      <button
        className={`process-row-content grid w-full cursor-pointer appearance-none grid-cols-[41px_1fr] gap-x-6 border-0 bg-transparent p-0 text-left ${isActive ? "opacity-100" : "opacity-[0.32]"}`}
        type="button"
        onClick={onSelect}
        aria-current={isActive ? "step" : undefined}
      >
        <span className="process-title text-right text-[32px] font-normal leading-10 tracking-[-0.02em] max-sm:text-2xl">
          {number}
        </span>
        <h3 className="process-title m-0 text-[32px] font-normal leading-10 tracking-[-0.02em] max-sm:text-2xl">
          {title}
        </h3>
        <p className="process-copy col-start-2 mt-2 w-[387px] max-w-full text-base font-normal leading-[24.8px] tracking-[-0.02em]">
          {copy}
        </p>
      </button>
      <span className="process-divider mt-6 block h-px w-full" aria-hidden="true" />
    </article>
  );
}

function IndustryImage({
  item,
  theme,
  phase
}: {
  item: IndustryItem;
  theme: ThemeMode;
  phase: CenterWipePhase;
}) {
  const layerState = phase === "idle" ? "current" : phase;

  return (
    <span className={`industry-logo-layer industry-logo-layer--${layerState}`}>
      <img
        className="industry-logo-image"
        src={item.src[theme]}
        alt={item.label}
        draggable={false}
      />
    </span>
  );
}

function IndustryCell({
  item,
  theme,
  sequenceIndex,
  phase
}: {
  item: IndustryItem;
  theme: ThemeMode;
  sequenceIndex: number;
  phase: CenterWipePhase;
}) {
  return (
    <article
      className="motion-opacity-item motion-stagger-item industry-chip relative flex h-20 items-center justify-center overflow-hidden text-center"
      style={motionDelay(`${110 + sequenceIndex * 35}ms`)}
      aria-label={item.label}
    >
      <span className="industry-logo-frame">
        <IndustryImage item={item} theme={theme} phase={phase} />
      </span>
    </article>
  );
}

export function IndustryStrip({ theme }: { theme: ThemeMode }) {
  const [activeIndustrySetIndex, setActiveIndustrySetIndex] = useState(0);
  const [renderedIndustryItems, setRenderedIndustryItems] = useState<IndustryItem[]>(() => industrySets[0]);
  const [industryPhases, setIndustryPhases] = useState<CenterWipePhase[]>(() =>
    industrySets[0].map(() => "idle")
  );
  const [isIndustryTransitioning, setIsIndustryTransitioning] = useState(false);
  const [isIndustryPaused, setIsIndustryPaused] = useState(false);
  const industryTimersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      industryTimersRef.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotionQuery.matches || isIndustryPaused || isIndustryTransitioning) {
      return undefined;
    }

    const rotationTimer = window.setTimeout(() => {
      const nextSetIndex = (activeIndustrySetIndex + 1) % industrySets.length;
      const nextSet = industrySets[nextSetIndex];

      industryTimersRef.current.forEach((timer) => window.clearTimeout(timer));
      industryTimersRef.current = [];
      setIsIndustryTransitioning(true);

      nextSet.forEach((nextItem, index) => {
        const startDelay = index * industryCellStepMs;

        industryTimersRef.current.push(
          window.setTimeout(() => {
            setIndustryPhases((currentPhases) =>
              currentPhases.map((phase, phaseIndex) => (phaseIndex === index ? "out" : phase))
            );
          }, startDelay)
        );

        industryTimersRef.current.push(
          window.setTimeout(() => {
            setRenderedIndustryItems((currentItems) =>
              currentItems.map((currentItem, itemIndex) => (itemIndex === index ? nextItem : currentItem))
            );
            setIndustryPhases((currentPhases) =>
              currentPhases.map((phase, phaseIndex) => (phaseIndex === index ? "in" : phase))
            );
          }, startDelay + industryCellWipeMs)
        );

        industryTimersRef.current.push(
          window.setTimeout(() => {
            setIndustryPhases((currentPhases) =>
              currentPhases.map((phase, phaseIndex) => (phaseIndex === index ? "idle" : phase))
            );
          }, startDelay + industryCellTransitionMs)
        );
      });

      industryTimersRef.current.push(
        window.setTimeout(() => {
          setActiveIndustrySetIndex(nextSetIndex);
          setIsIndustryTransitioning(false);
        }, industrySetTransitionMs)
      );
    }, industrySetHoldMs);

    return () => window.clearTimeout(rotationTimer);
  }, [activeIndustrySetIndex, isIndustryPaused, isIndustryTransitioning]);

  return (
    <div
      className="industry-grid mt-20"
      aria-label="Industries"
      onMouseEnter={() => setIsIndustryPaused(true)}
      onMouseMove={() => setIsIndustryPaused(true)}
      onMouseLeave={() => setIsIndustryPaused(false)}
      onFocus={() => setIsIndustryPaused(true)}
      onBlur={() => setIsIndustryPaused(false)}
    >
      {renderedIndustryItems.map((industry, index) => (
        <IndustryCell
          key={`industry-cell-${index}`}
          item={industry}
          theme={theme}
          sequenceIndex={index}
          phase={industryPhases[index] ?? "idle"}
        />
      ))}
    </div>
  );
}
function WorkMonitorSequence({
  visual,
  isHovered
}: {
  visual: WorkVisualSequence;
  isHovered: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [canAnimate, setCanAnimate] = useState(false);

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMotionState = () => {
      const shouldAnimate = hoverQuery.matches && !reducedMotionQuery.matches;
      setCanAnimate(shouldAnimate);

      if (!shouldAnimate) {
        setActiveIndex(0);
      }
    };

    updateMotionState();
    hoverQuery.addEventListener("change", updateMotionState);
    reducedMotionQuery.addEventListener("change", updateMotionState);

    return () => {
      hoverQuery.removeEventListener("change", updateMotionState);
      reducedMotionQuery.removeEventListener("change", updateMotionState);
    };
  }, []);

  useEffect(() => {
    if (!canAnimate || !isHovered) {
      setActiveIndex(0);
      return undefined;
    }

    let nextIndex = 0;
    let sequenceTimer: number | undefined;
    setActiveIndex(0);

    const firstStepTimer = window.setTimeout(() => {
      nextIndex = 1 % visual.screens.length;
      setActiveIndex(nextIndex);

      sequenceTimer = window.setInterval(() => {
        nextIndex = (nextIndex + 1) % visual.screens.length;
        setActiveIndex(nextIndex);
      }, workSequenceStepMs);
    }, workSequenceHoldMs);

    return () => {
      window.clearTimeout(firstStepTimer);

      if (sequenceTimer !== undefined) {
        window.clearInterval(sequenceTimer);
      }
    };
  }, [canAnimate, isHovered, visual.screens.length]);

  return (
    <div className="wareiq-visual">
      <div className="wareiq-visual-stage">
        <div className="wareiq-screen-mask">
          {visual.screens.map((screen, index) => (
            <img
              key={screen.src}
              className={`wareiq-screen${index === activeIndex ? " is-active" : ""}`}
              src={screen.src}
              alt=""
              aria-hidden="true"
              decoding="async"
              draggable={false}
              loading={index === 0 ? "eager" : "lazy"}
            />
          ))}
        </div>
        <img
          className="wareiq-monitor"
          src={visual.monitorSrc}
          alt=""
          aria-hidden="true"
          decoding="async"
          draggable={false}
          loading="eager"
        />
      </div>
    </div>
  );
}

function WorkCard({ title, meta, span, visual, motionClassName = "", motionStyle }: WorkItem & MotionProps) {
  const hasImageStack = visual?.type === "image-stack";

  return (
    <article
      className={`${motionClassName} motion-work-card ${
        span === "full"
          ? "w-full"
          : "w-[536px] max-w-full"
      }`}
      style={motionStyle}
    >
      <div className="w-full max-w-full">
        <h3 className="work-title m-0 max-w-full whitespace-nowrap text-[32px] font-normal leading-10 tracking-[-0.02em] max-sm:whitespace-normal max-sm:text-2xl">
          {title}
        </h3>
        <p className="work-meta mt-2 text-base font-normal leading-[24.8px] tracking-[-0.02em]">{meta}</p>
      </div>
      <div className="visual-panel visual-panel--image-stack motion-work-visual mt-4 h-[536px] w-full max-md:h-[360px]" data-parallax-speed="0.14" aria-hidden="true">
        {hasImageStack ? <CinematicImageStack images={visual.images} cycleOnHover /> : null}
      </div>
    </article>
  );
}

function CTASection({ motionRef }: MotionSectionProps) {
  return (
    <section
      ref={motionRef}
      className={`${containerClass} cta-panel motion-fade-up motion-distance-md mt-[240px] flex items-start justify-between p-20 max-md:mt-24 max-md:flex-col max-md:gap-10 max-md:p-10 max-sm:p-6`}
      id="contact"
      aria-labelledby="cta-title"
      data-motion-reveal="cta"
      data-motion-state="idle"
    >
      <div className="w-[536px] max-w-full">
        <h2
          id="cta-title"
          className="section-title motion-fade-up m-0 text-[40px] font-normal leading-[50px] tracking-[-0.02em] max-sm:text-[30px] max-sm:leading-[38px]"
          style={motionDelay("120ms")}
        >
          Let’s make something
          <br />
          worth making.
        </h2>
        <p
          className="motion-fade-up mt-4 max-w-[536px] text-base font-normal leading-[24.8px] tracking-[-0.02em]"
          style={motionDelay("180ms")}
        >
          If you&apos;re building something that matters and you want a design partner with the rigour, the range, and the conviction to do it justice - 
          <br />
          we should talk.
        </p>
      </div>
      <a
        className="cta-button motion-fade-up inline-flex shrink-0 items-center justify-center border px-6 py-2 text-sm font-medium leading-[21.7px] tracking-[-0.02em] max-md:mt-0"
        style={motionDelay("280ms")}
        href="mailto:hello@designtribe.com"
      >
        Get Started
      </a>
    </section>
  );
}

export function Footer({ motionRef, theme }: MotionSectionProps & { theme: ThemeMode }) {
  return (
    <footer
      ref={motionRef}
      className="site-footer pb-20 pt-[240px]"
      id="about"
      data-motion-reveal="footer"
      data-motion-state="idle"
    >
      <div className={`${containerClass} motion-fade-up flex items-start justify-between gap-10 max-md:flex-col`}>
        <div className="flex items-center gap-6">
          <img className="h-[104px] w-[139px]" src={themeAssets[theme].footerLogo} alt="Design Tribe" />
          <div>
          <h2 className="footer-title m-0 text-2xl font-medium leading-[30px] tracking-[-0.02em] max-sm:text-xl">
            UXUI Studio Pvt Ltd.
          </h2>
          <address className="footer-copy mt-2 not-italic text-sm font-normal leading-[21.7px] tracking-[-0.02em]">
            <p>H P -03-01, Lower Ground Floor</p>
            <p>Birla Navya, Amoda 2, Sector 63 A</p>
            <p>Gurgaon, Haryana, India 122102</p>
          </address>
          </div>
        </div>
        <nav className="footer-nav grid h-[98px] w-[208px] grid-cols-2 grid-rows-3 gap-x-12 gap-y-4 text-sm font-normal leading-[21.7px] tracking-[-0.02em]" aria-label="Footer navigation">
          <a href="/#about">About Us</a>
          <a href="https://www.instagram.com/" rel="noreferrer" target="_blank">Instagram</a>
          <a href="/#work">Work</a>
          <a href="https://www.linkedin.com/" rel="noreferrer" target="_blank">LinkedIn</a>
          <a href="/services/branding">Services</a>
          <a href="https://www.facebook.com/" rel="noreferrer" target="_blank">Facebook</a>
        </nav>
      </div>
    </footer>
  );
}

type ThemedHomePageProps = {
  theme: ThemeMode;
  onToggleTheme: () => void;
};

function ThemedHomePage({ theme, onToggleTheme }: ThemedHomePageProps) {
  const [activeProcessIndex, setActiveProcessIndex] = useState(0);
  const processScrollRef = useRef<HTMLDivElement | null>(null);
  const trustedRef = useRevealOnView<HTMLElement>();
  const servicesRef = useRevealOnView<HTMLElement>();
  const humanIntroRef = useRevealOnView<HTMLElement>();
  const humanAiRef = useRevealOnView<HTMLElement>();
  const processRef = useRevealOnView<HTMLElement>();
  const industriesRef = useRevealOnView<HTMLElement>();
  const workRef = useRevealOnView<HTMLElement>();
  const ctaRef = useRevealOnView<HTMLElement>();
  const footerRef = useRevealOnView<HTMLElement>();

  useEffect(() => {
    const processScrollArea = processScrollRef.current;
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    if (!processScrollArea || reducedMotionQuery.matches) {
      return undefined;
    }

    const stickyTop = 80;
    let frame = 0;

    const updateProcessStep = () => {
      frame = 0;

      if (!desktopQuery.matches) {
        setActiveProcessIndex(0);
        return;
      }

      const rect = processScrollArea.getBoundingClientRect();
      const scrollableDistance = Math.max(1, processScrollArea.offsetHeight - window.innerHeight);
      const progress = Math.min(0.999, Math.max(0, (stickyTop - rect.top) / scrollableDistance));
      const nextIndex = Math.min(processRows.length - 1, Math.floor(progress * processRows.length));

      setActiveProcessIndex((currentIndex) => (
        currentIndex === nextIndex ? currentIndex : nextIndex
      ));
    };

    const requestProcessStepUpdate = () => {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(updateProcessStep);
    };

    updateProcessStep();
    window.addEventListener("scroll", requestProcessStepUpdate, { passive: true });
    window.addEventListener("resize", requestProcessStepUpdate);
    desktopQuery.addEventListener("change", updateProcessStep);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      window.removeEventListener("scroll", requestProcessStepUpdate);
      window.removeEventListener("resize", requestProcessStepUpdate);
      desktopQuery.removeEventListener("change", updateProcessStep);
    };
  }, []);

  const selectProcessStep = (index: number) => {
    setActiveProcessIndex(index);

    const processScrollArea = processScrollRef.current;
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    if (!processScrollArea || !desktopQuery.matches) {
      return;
    }

    const stickyTop = 80;
    const scrollAreaTop = window.scrollY + processScrollArea.getBoundingClientRect().top;
    const scrollableDistance = Math.max(1, processScrollArea.offsetHeight - window.innerHeight);
    const targetTop = scrollAreaTop - stickyTop + (scrollableDistance * index) / processRows.length + 2;

    window.scrollTo({
      top: targetTop,
      behavior: reducedMotionQuery.matches ? "auto" : "smooth"
    });
  };

  return (
    <div
      className="homepage min-h-screen"
      data-theme={theme}
    >
      <Header theme={theme} onToggleTheme={onToggleTheme} />
      <BottomFloatingNav theme={theme} onToggleTheme={onToggleTheme} />
      <main>
        <section
          className={`${containerClass} mt-[240px] flex flex-col items-start gap-8 max-md:mt-24`}
          aria-labelledby="hero-title"
        >
          <div className="flex w-[450px] max-w-full flex-col items-start gap-4">
            <p className="hero-eyebrow m-0 inline-block px-4 py-2 text-sm font-normal leading-[21.7px] tracking-[-0.02em]">
              GUIDED BY HUMANS. POWERED BY AI.
            </p>
            <SplitLineRevealText
              as="h1"
              id="hero-title"
              className="hero-title m-0 w-full text-5xl font-normal leading-[60px] tracking-[-0.02em] max-sm:text-[40px] max-sm:leading-[50px]"
            >
              Design that thinks. Work that endures.
            </SplitLineRevealText>
            <SplitLineRevealText
              as="p"
              delay={0.18}
              className="hero-copy m-0 w-full text-base font-normal leading-[24.8px] tracking-[-0.02em]"
            >
              We are a full-service design studio that brings together strategic rigour, human craft, and deep technical fluency to create brands, products, and experiences that move people and drive lasting business value.
            </SplitLineRevealText>
          </div>
          <video
            className="visual-panel motion-soft-scale aspect-video w-full object-cover"
            data-parallax-speed="0.12"
            data-motion-on-load="soft-scale"
            style={motionDelay("260ms")}
            src={heroVideoSrc}
            aria-label="Design Tribe hero video"
            autoPlay
            controls
            loop
            muted
            playsInline
            preload="metadata"
          />
        </section>

        <section
          ref={trustedRef}
          className={`${containerClass} mt-[240px] max-md:mt-24`}
          aria-labelledby="trusted-title"
          data-motion-reveal="trusted"
          data-motion-state="idle"
        >
          <h2 id="trusted-title" className="section-kicker motion-fade-up mb-4 mt-0 text-2xl font-normal leading-[30px] tracking-[-0.02em]">
            Trusted by teams across industries
          </h2>
          <ClientLogoStrip theme={theme} />
        </section>

        <section
          ref={servicesRef}
          className={`${containerClass} mt-[240px] max-md:mt-24`}
          aria-labelledby="services-title"
          data-motion-reveal="services"
          data-motion-state="idle"
        >
          <SectionHeader
            id="services-title"
            title={
              <>
                Design that moves people.
                <br />
                And business.
              </>
            }
            body="Intentional design is the foundation. Purposeful experience is the method. Results - for your users and your bottom line - are always the objective. From brand identity to AI-native interfaces, we shape every touchpoint with precision and care."
          />
          <div className="mt-20 flex flex-wrap items-center gap-20">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                {...service}
                motionClassName="motion-fade-up motion-stagger-item motion-distance-md motion-duration-calm"
                motionStyle={motionDelay(`${130 + index * 75}ms`)}
              />
            ))}
          </div>
        </section>

        <section
          ref={humanIntroRef}
          className={`${containerClass} mt-20 flex flex-wrap items-center gap-20`}
          aria-label="Human and AI principles"
          data-motion-reveal="human-intro"
          data-motion-state="idle"
        >
          {humanIntroItems.map((item, index) => (
            <HumanIntroCard
              key={item.title}
              {...item}
              motionClassName="motion-fade-up motion-stagger-item motion-distance-sm motion-duration-soft"
              motionStyle={motionDelay(`${index * 90}ms`)}
            />
          ))}
        </section>

        <HumanAiBentoSection motionRef={humanAiRef} />

        <section
          ref={processRef}
          className={`${containerClass} mt-[240px] max-md:mt-24`}
          aria-labelledby="process-title"
          data-motion-reveal="process"
          data-motion-state="idle"
        >
          <SectionHeader
            id="process-title"
            title={
              <>
                From idea to execution,
                <br />
                we keep the process clear.
              </>
            }
            body={
              <>
                We bring structure to every stage — understanding
                <br />
                the problem, shaping the direction, building the
                <br />
                experience, and improving it over time.
              </>
            }
          />
          <div ref={processScrollRef} className="process-scroll-section mt-20">
            <div className="process-sticky-stage">
              <div
                className="motion-fade-up motion-distance-md motion-duration-calm flex items-center gap-20 max-lg:flex-col max-lg:items-start"
                style={motionDelay("130ms")}
              >
                <div className="flex items-start gap-20">
                  <div className="process-rail relative h-[536px] w-1 shrink-0 overflow-hidden rounded-full" aria-hidden="true">
                    <span
                      className="process-progress block w-full rounded-full"
                      style={{ height: `${processRailHeights[activeProcessIndex]}px` }}
                    />
                  </div>
                  <div className="flex w-[452px] max-w-[calc(100vw-144px)] flex-col gap-6">
                    {processRows.map((row, index) => (
                      <ProcessRow
                        key={row.number}
                        {...row}
                        isActive={index === activeProcessIndex}
                        onSelect={() => selectProcessStep(index)}
                        motionClassName="motion-fade-up motion-stagger-item motion-distance-sm motion-duration-soft"
                        motionStyle={motionDelay(`${240 + index * 80}ms`)}
                      />
                    ))}
                  </div>
                </div>
                <div className="visual-panel process-visual-panel h-[536px] w-[536px] max-w-full max-md:h-[360px]" data-parallax-speed="0.18" aria-hidden="true">
                  <ProcessVisualStack images={processVisualImages} activeIndex={activeProcessIndex} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          ref={industriesRef}
          className={`${containerClass} mt-[159px] max-md:mt-24`}
          aria-labelledby="industries-title"
          data-motion-reveal="industries"
          data-motion-state="idle"
        >
          <SectionHeader
            id="industries-title"
            title={
              <>
                Built across industries.
                <br />
                Designed around
                <br />
                business needs.
              </>
            }
            body="We shape digital products, websites, presentations, and communication for businesses where clarity, trust, intelligence, and execution matter."
          />
          <IndustryStrip theme={theme} />
        </section>

        <section
          ref={workRef}
          className={`${containerClass} mt-[240px] max-md:mt-24`}
          id="work"
          aria-labelledby="work-title"
          data-motion-reveal="work"
          data-motion-state="idle"
        >
          <SectionHeader
            id="work-title"
            title={
              <>
                Work shaped around
                <br />
                real business needs.
              </>
            }
            body={
              <>
                We work across products, websites, presentations,
                <br />
                campaigns, and internal systems — helping teams
                <br />
                turn complex ideas into clear, usable, and effective
                <br />
                digital experiences.
              </>
            }
          />
          <div className="mt-20 flex flex-wrap items-center gap-20">
            {workItems.map((item, index) => (
              <WorkCard
                key={item.title}
                {...item}
                motionClassName="motion-fade-up motion-stagger-item motion-distance-md motion-duration-calm"
                motionStyle={motionDelay(`${130 + index * 85}ms`)}
              />
            ))}
          </div>
        </section>

        <CTASection motionRef={ctaRef} />
      </main>
      <Footer motionRef={footerRef} theme={theme} />
    </div>
  );
}

export function HomePage() {
  usePageMotionReady();
  useSoftParallax();
  const [activeTheme, setActiveTheme] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") {
      return "light";
    }

    return window.localStorage.getItem("designtribe-theme") === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    window.localStorage.setItem("designtribe-theme", activeTheme);
  }, [activeTheme]);

  const toggleTheme = () => {
    setActiveTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  return <ThemedHomePage theme={activeTheme} onToggleTheme={toggleTheme} />;
}
