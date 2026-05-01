import { useState } from "react";

function ChatPage() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello 👋 Ask me anything about Nigerian law."
    }
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessages = [
      ...messages,
      { sender: "user", text: input },
      { sender: "ai", text: "This is a sample AI response." }
    ];

    setMessages(newMessages);
    setInput("");
  };

  return (
    <div className="chat-container">

      {/* CHAT AREA */}
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`chat-bubble ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      </div>

      {/* PRELOADED PROMPTS */}
      <div className="chat-prompts">
        <button onClick={() => setInput("What are my rights if arrested in Nigeria?")}>
          Arrest rights
        </button>

        <button onClick={() => setInput("Tenant refusing to leave, what can I do?")}>
          Tenant issue
        </button>

        <button onClick={() => setInput("Can police search my phone without permission?")}>
          Police search
        </button>
      </div>

      {/* INPUT */}
      <div className="chat-input">
        <input
          type="text"
          placeholder="Ask a legal question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={sendMessage}>Send</button>
      </div>

    </div>
  );
}

export default ChatPage;