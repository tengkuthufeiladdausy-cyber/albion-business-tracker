import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import TopStatusBar from "./TopStatusBar";
import SplashScreen from "./SplashScreen";
import { ToastProvider } from "./Toast";
import { applySavedTheme } from "./ThemePicker";
import "../styles/premium-ui.css";

applySavedTheme();

export default function PremiumLayout() {
  return (
    <ToastProvider>
      <SplashScreen />

      <div className="premium-app-shell">
        <Sidebar />

        <div className="premium-main-area">
          <TopStatusBar />

          <main className="premium-page-content">
            <Outlet />
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}
