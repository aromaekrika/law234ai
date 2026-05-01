import { Routes, Route } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import DashboardHome from "./nonlegal/DashboardHome";
import ChatPage from "./nonlegal/ChatPage";
import Documents from "./nonlegal/Documents";
import Rights from "./nonlegal/Rights";
import CaseAnalysis from "./nonlegal/CaseAnalysis";

function NonLegalDashboard() {
  return (
    <div className="dashboard">

      <Sidebar />

      <div className="dashboard-content">
        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="chat" element={<ChatPage />} />
          <Route path="documents" element={<Documents />} />
          <Route path="rights" element={<Rights />} />
          <Route path="analysis" element={<CaseAnalysis />} />
        </Routes>
      </div>

    </div>
  );
}

export default NonLegalDashboard;