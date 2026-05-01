import { useState } from "react";

function KnowledgeBase() {
  const [selected, setSelected] = useState(null);

  const topics = [
    {
      title: "Criminal Law",
      content: "Covers offenses like theft, assault, and legal procedures in Nigeria."
    },
    {
      title: "Property Law",
      content: "Focuses on land ownership, tenancy, and property disputes."
    },
    {
      title: "Employment Law",
      content: "Deals with worker rights, contracts, and workplace disputes."
    },
    {
      title: "Family Law",
      content: "Covers marriage, divorce, custody, and inheritance."
    }
  ];

  return (
    <div className="knowledge-page">

      <h1>Knowledge Base</h1>

      <div className="knowledge-layout">

        {/* SIDEBAR */}
        <div className="knowledge-sidebar">
          {topics.map((topic, index) => (
            <div
              key={index}
              className={`knowledge-item ${selected === index ? "active" : ""}`}
              onClick={() => setSelected(index)}
            >
              {topic.title}
            </div>
          ))}
        </div>

        {/* CONTENT */}
        <div className="knowledge-content">
          {selected !== null ? (
            <>
              <h2>{topics[selected].title}</h2>
              <p>{topics[selected].content}</p>
            </>
          ) : (
            <p>Select a topic to read</p>
          )}
        </div>

      </div>

    </div>
  );
}

export default KnowledgeBase;