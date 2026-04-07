import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppNav } from "./components/AppNav";
import EvCounterPage from "./pages/EvCounterPage";
import SimpleCounterPage from "./pages/SimpleCounterPage";

export default function App() {
  return (
    <BrowserRouter>
      <AppNav />
      <Routes>
        <Route path="/" element={<EvCounterPage />} />
        <Route path="/simple" element={<SimpleCounterPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
