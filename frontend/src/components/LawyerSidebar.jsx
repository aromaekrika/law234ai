import { Link } from "react-router-dom";

function LawyerSidebar() {
  return (
    <div className="sidebar">

      <h2 className="logo">Law234AI Pro</h2>

      <nav>
        <Link to="/lawyer">Overview</Link>
        <Link to="/lawyer/cases">Case Management</Link>
        <Link to="/lawyer/drafting">Document Drafting</Link>
        <Link to="/lawyer/chat">AI Assistant</Link>
      </nav>

    </div>
  );
}

export default LawyerSidebar;