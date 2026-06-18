import { useEffect, useState } from "react";
import { HomePage } from "./components/HomePage";
import { ServicePage } from "./components/ServicePage";

export default function App() {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname);
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const navigate = (nextPath: string) => {
    if (nextPath === window.location.pathname) {
      return;
    }

    window.history.pushState(null, "", nextPath);
    setPath(nextPath);
  };

  if (path.startsWith("/services/")) {
    return <ServicePage slug={path.replace("/services/", "")} onNavigate={navigate} />;
  }

  return <HomePage />;
}
