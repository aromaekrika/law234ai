import { Routes, Route } from "react-router-dom";
import LawyerSidebar from "../components/LawyerSidebar";

import LawyerHome from "./lawyer/LawyerHome";
import Cases from "./lawyer/Cases";
import Drafting from "./lawyer/Drafting";
import LawyerChat from "./lawyer/LawyerChat";

function LegalDashboard() {
  return (
    <div className="dashboard">

      <LawyerSidebar />

      <div className="dashboard-content">
        <Routes>
          <Route path="/" element={<LawyerHome />} />
          <Route path="cases" element={<Cases />} />
          <Route path="drafting" element={<Drafting />} />
          <Route path="chat" element={<LawyerChat />} />
        </Routes>
      </div>

    </div>
  );
}

export default LegalDashboard;