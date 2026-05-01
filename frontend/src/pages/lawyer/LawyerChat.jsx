import { useState } from "react";

function LawyerChat() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      summary: "Case analysis ready.",
      law: "Relevant Nigerian tenancy law applies.",
      recommendation: "Issue proper notice before eviction."
    }
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([
      ...messages,
      { sender: "user", text: input },
      {
        sender: "ai",
        summary: "AI generated summary",
        law: "Applicable law here",
        recommendation: "Recommended action here"
      }
    ]);

    setInput("");
  };

  return (
    <div className="lawyer-chat-layout">

      {/* LEFT: CONTEXT PANEL */}
      <div className="chat-context">

        <h3>Case Context</h3>

        <p><strong>Case:</strong> Tenant Dispute</p>
        <p><strong>Client:</strong> John Doe</p>

        {/* FILE UPLOAD */}
        <input type="file" />

        <textarea placeholder="Add notes..." />

      </div>

      {/* RIGHT: CHAT PANEL */}
      <div className="chat-main">

        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className="chat-block">

              {msg.sender === "user" && (
                <div className="chat-user">{msg.text}</div>
              )}

              {msg.sender === "ai" && (
                <div className="chat-ai">
                  <p><strong>Summary:</strong> {msg.summary}</p>
                  <p><strong>Applicable Law:</strong> {msg.law}</p>
                  <p><strong>Recommendation:</strong> {msg.recommendation}</p>
                </div>
              )}

            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="chat-input">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about this case..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>

      </div>

    </div>
  );
}

export default LawyerChat;