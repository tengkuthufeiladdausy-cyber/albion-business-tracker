import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(
    () => sessionStorage.getItem("abt-splash-shown") !== "1"
  );

  useEffect(() => {
    if (!visible) return;

    let cancelled = false;
    const started = Date.now();

    async function boot() {
      const deadline = Date.now() + 3500;

      while (!cancelled && Date.now() < deadline) {
        try {
          const response = await fetch("/api/dashboard/summary");
          if (response.ok) break;
        } catch {
          try {
            const response = await fetch(
              "http://127.0.0.1:8000/api/dashboard/summary"
            );
            if (response.ok) break;
          } catch {
            // Backend may still be starting.
          }
        }

        await new Promise((resolve) => setTimeout(resolve, 220));
      }

      const minimum = 1000;
      const wait = Math.max(0, minimum - (Date.now() - started));
      await new Promise((resolve) => setTimeout(resolve, wait));

      if (!cancelled) {
        sessionStorage.setItem("abt-splash-shown", "1");
        setVisible(false);
      }
    }

    boot();

    return () => {
      cancelled = true;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="splash-screen">
      <div className="splash-card">
        <div className="splash-icon">⚔️</div>
        <h1>Albion Business Tracker</h1>
        <p>Preparing your silver empire...</p>

        <div className="splash-loader">
          <div />
        </div>

        <span>Loading database & dashboard</span>
      </div>
    </div>
  );
}
