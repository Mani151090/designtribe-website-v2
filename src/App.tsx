import { useEffect, useLayoutEffect, useState } from "react";
import { HomePage } from "./components/HomePage";
import { ServicePage } from "./components/ServicePage";

const getRoute = () => window.location.pathname + window.location.hash;

const jumpWithoutSmoothScroll = (targetTop: number) => {
  const root = document.documentElement;
  const previousScrollBehavior = root.style.scrollBehavior;

  root.style.scrollBehavior = "auto";
  window.scrollTo({ top: targetTop, left: 0, behavior: "auto" });
  root.style.scrollBehavior = previousScrollBehavior;
};

export default function App() {
  const [route, setRoute] = useState(getRoute);
  const path = route.split("#")[0] || "/";

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getRoute());
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    if (!("scrollRestoration" in window.history)) {
      return undefined;
    }

    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useLayoutEffect(() => {
    const hash = route.includes("#") ? route.slice(route.indexOf("#") + 1) : "";
    const frame = window.requestAnimationFrame(() => {
      if (!hash) {
        jumpWithoutSmoothScroll(0);
        return;
      }

      const target = document.getElementById(decodeURIComponent(hash));
      if (!target) {
        jumpWithoutSmoothScroll(0);
        return;
      }

      const targetTop = window.scrollY + target.getBoundingClientRect().top;
      jumpWithoutSmoothScroll(targetTop);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [route]);

  const navigate = (nextPath: string) => {
    if (nextPath === getRoute()) {
      return;
    }

    window.history.pushState(null, "", nextPath);
    setRoute(nextPath);
  };

  if (path.startsWith("/services/")) {
    return <ServicePage slug={path.replace("/services/", "")} onNavigate={navigate} />;
  }

  return <HomePage />;
}
