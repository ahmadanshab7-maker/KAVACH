import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import EvidencePage from "./pages/EvidencePage";
import TelemetryPage from "./pages/TelemetryPage";
import TrustEnginePage from "./pages/TrustEnginePage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/telemetry" element={<TelemetryPage />} />
        <Route path="/trust-engine" element={<TrustEnginePage />} />
        <Route path="/evidence" element={<EvidencePage />} />
      </Route>
    </Routes>
  );
}
