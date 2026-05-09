import { Link } from "react-router-dom";
import { useState } from "react";
import AuthModal from "../auth/AuthModal";


function Navbar() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="container nav-content">
          <h1 className="logo">Law234AI</h1>

          <div className="nav-links">
            <a href="#features">Features</a>
            <Link to="/knowledge">Knowledge</Link>
            <Link to="/support">Support</Link>
          </div>

          <button 
            className="btn-primary"
            onClick={() => setShowModal(true)}
          >
            Get Started
          </button>
        </div>
      </nav>

      {showModal && <AuthModal closeModal={() => setShowModal(false)} />}
    </>
  );
}

export default Navbar;