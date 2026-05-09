import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="container hero-content">

        {/* LEFT */}
        <div className="hero-text">
          <h1>
            Accessible Legal Intelligence for Nigerians
          </h1>

          <p>
            Get instant legal guidance, generate documents, and understand your rights — powered by AI.
          </p>

          <div className="hero-buttons">
            <button 
              className="btn-primary"
              onClick={() => navigate("/dashboard")}
            >
              I need legal help
            </button>

            <button 
              className="btn-secondary"
              onClick={() => navigate("/lawyer")}
            >
              I’m a legal professional
            </button>
          </div>
        </div>

        {/* RIGHT (Chat Preview) */}
        
<div className="chat-preview">
  <div className="chat-box">

    <div className="chat-message user">
      What are my rights if I'm arrested in Nigeria?
    </div>

    <div className="chat-message ai">
      Under Nigerian law, you have the right to remain silent, consult a lawyer, and be informed of the reason for your arrest.
    </div>

  </div>
</div>

      </div>
      
    
    
    </section>
  );
}

export default Hero;