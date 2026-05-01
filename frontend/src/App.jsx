import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/landing";
import NonLegalDashboard from "./pages/NonLegalDashboard";
import LegalDashboard from "./pages/LegalDashboard";
import KnowledgeBase from "./pages/KnowledgeBase";
import Support from "./pages/Support";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard/*" element={<NonLegalDashboard />} />
        <Route path="/lawyer/*" element={<LegalDashboard />} />
        <Route path="/knowledge" element={<KnowledgeBase />} />
        <Route path="/support" element={<Support />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;