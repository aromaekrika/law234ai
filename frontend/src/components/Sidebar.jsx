import { Link } from "react-router-dom";
import BackButton from "../components/BackButton";
function Sidebar() {
  return (
    <div className="sidebar">
      <BackButton />

      <h2 className="logo">Law234AI</h2>

      <nav>
        <Link to="/dashboard">Home</Link>
        <Link to="/dashboard/chat">AI Chat</Link>
        <Link to="/dashboard/documents">Documents</Link>
        <Link to="/dashboard/rights">Know Your Rights</Link>
        <Link to="/dashboard/analysis">Case Analysis</Link>
      </nav>

    </div>
  );
}

export default Sidebar;