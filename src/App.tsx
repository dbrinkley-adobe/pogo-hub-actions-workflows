import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { IMSProvider } from "./contexts/IMSProvider";
import { Provider } from "@react-spectrum/s2";
import { AppShell } from "./components/layout/AppShell";
import { QuickActionDetail } from "./components/detail/QuickActionDetail";

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div style={{ padding: 48, color: "var(--spectrum-gray-800)" }}>
      <h2>{title}</h2>
      <p style={{ color: "var(--spectrum-gray-600)" }}>Coming soon</p>
    </div>
  );
}

function App() {
  return (
    <Provider colorScheme="dark">
      <IMSProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppShell />}>
              <Route index element={<Navigate to="/workflows/chromify" replace />} />
              <Route path="apps" element={<PlaceholderPage title="Apps" />} />
              <Route path="quick-actions" element={<PlaceholderPage title="Quick actions" />} />
              <Route path="workflows" element={<PlaceholderPage title="Workflows" />} />
              <Route path="workflows/:actionId" element={<QuickActionDetail />} />
              <Route path="projects" element={<PlaceholderPage title="Projects" />} />
              <Route path="discover" element={<PlaceholderPage title="Discover" />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </IMSProvider>
    </Provider>
  );
}

export default App;
