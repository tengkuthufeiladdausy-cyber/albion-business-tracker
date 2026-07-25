import { useEffect, useState } from "react";
import { Clock3, Target } from "lucide-react";

function formatNumber(value) {
  return Number(value || 0).toLocaleString("id-ID");
}

export default function TopStatusBar() {
  const [now, setNow] = useState(new Date());
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadSummary() {
      const urls = [
        "/api/dashboard/summary",
        "http://127.0.0.1:8000/api/dashboard/summary"
      ];

      for (const url of urls) {
        try {
          const response = await fetch(url);
          if (!response.ok) continue;

          const data = await response.json();
          if (active) setSummary(data);
          return;
        } catch {
          // Try next URL.
        }
      }
    }

    loadSummary();
    const poller = setInterval(loadSummary, 15000);

    return () => {
      active = false;
      clearInterval(poller);
    };
  }, []);

  const goal = Number(
    summary?.goal ??
    summary?.goal_silver ??
    1_000_000_000
  );

  const current = Number(
    summary?.current_silver ??
    summary?.current_balance ??
    summary?.net_worth ??
    0
  );

  const progressFromApi = Number(
    summary?.goal_progress_percent ??
    summary?.progress_percent ??
    NaN
  );

  const progress = Number.isFinite(progressFromApi)
    ? Math.max(0, Math.min(100, progressFromApi))
    : Math.max(0, Math.min(100, goal > 0 ? (current / goal) * 100 : 0));

  const timeText = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  const dateText = now.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  return (
    <header className="top-status-bar">
      <div className="top-clock">
        <Clock3 size={17} />
        <div>
          <strong>{timeText}</strong>
          <span>{dateText}</span>
        </div>
      </div>

      <div className="top-goal">
        <div className="top-goal-title">
          <span><Target size={16} /> Silver Goal</span>
          <strong>{progress.toFixed(2)}%</strong>
        </div>

        <div className="top-goal-values">
          <span>{formatNumber(current)}</span>
          <span>/ {formatNumber(goal)}</span>
        </div>

        <div className="top-goal-track">
          <div className="top-goal-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </header>
  );
}
