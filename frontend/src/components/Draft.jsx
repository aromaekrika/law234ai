import { useState } from "react";

export default function Draft() {
  const [type, setType] = useState("");
  const [details, setDetails] = useState("");
  const [result, setResult] = useState("");

  const generateDoc = async () => {
    const res = await fetch("http://localhost:8000/draft", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        document_type: type,
        details: details
      })
    });

    const data = await res.json();
    setResult(data.document);
  };

  return (
    <div>
      <h2>Document Drafting</h2>

      <input
        placeholder="Document Type (e.g NDA)"
        value={type}
        onChange={(e) => setType(e.target.value)}
      />

      <textarea
        placeholder="Enter details..."
        value={details}
        onChange={(e) => setDetails(e.target.value)}
      />

      <button onClick={generateDoc}>Generate</button>

      <pre>{result}</pre>
    </div>
  );
}