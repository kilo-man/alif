import LandingPage from "@/pages/LandingPage";
import DashboardPage from "@/pages/DashboardPage";

// Plain check of the URL (no router library, no hooks): /dashboard shows the dashboard.
export default function App() {
  return window.location.pathname === "/dashboard" ? <DashboardPage /> : <LandingPage />;
}
