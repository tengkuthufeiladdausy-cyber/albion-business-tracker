import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TopStatusBar from "./components/TopStatusBar";
import SplashScreen from "./components/SplashScreen";
import { ToastProvider } from "./components/Toast";
import Dashboard from "./pages/Dashboard";
import Courier from "./pages/Courier";
import Fishing from "./pages/Fishing";
import Refining from "./pages/Refining";
import Market from "./pages/Market";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <ToastProvider>
      <SplashScreen />

      <div className="app-shell">
        <Sidebar />

        <div className="app-main">
          <TopStatusBar />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/courier" element={<Courier />} />
              <Route path="/fishing" element={<Fishing />} />
              <Route path="/refining" element={<Refining />} />
              <Route path="/market" element={<Market />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}
