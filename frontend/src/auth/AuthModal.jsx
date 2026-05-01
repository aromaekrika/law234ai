import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AuthModal({ closeModal }) {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleContinue = (role) => {
    closeModal();

    if (role === "user") {
      navigate("/dashboard");
    } else {
      navigate("/lawyer");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">

        {/* CLOSE */}
        <span className="close" onClick={closeModal}>×</span>

        {/* TOGGLE */}
        <div className="auth-toggle">
          <button onClick={() => setIsLogin(true)}>Login</button>
          <button onClick={() => setIsLogin(false)}>Signup</button>
        </div>

        {/* FORM */}
        <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>

        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        {/* ROLE SELECT */}
        <p>Select Role:</p>

        <div className="role-buttons">
          <button onClick={() => handleContinue("user")}>
            Non-Legal User
          </button>

          <button onClick={() => handleContinue("lawyer")}>
            Legal Professional
          </button>
        </div>

      </div>
    </div>
  );
}

export default AuthModal;