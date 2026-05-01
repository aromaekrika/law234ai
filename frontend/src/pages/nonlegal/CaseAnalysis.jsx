import { useState } from "react";

function CaseAnalysis() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);

  const handleAnalyze = () => {
    if (!text.trim()) return;

    // Mock AI response (replace later with backend)
    setResult({
      summary:
        "This case involves a dispute between a landlord and tenant regarding eviction.",
      issues: [
        "Lack of proper eviction notice",
        "Tenant rights violation",
        "Possible unlawful eviction"
      ],
      insight:
        "Under Nigerian law, tenants must be given proper notice before eviction. Failure to do so may render the eviction unlawful."
    });
  };

  return (
    <div>
      <h2>Case Analysis</h2>

      {/* TEXT INPUT */}
      <textarea
        placeholder="Paste your legal issue or case details..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* FILE UPLOAD (UI only for now) */}
      <input type="file" />

      {/* BUTTON */}
      <button className="btn-primary" onClick={handleAnalyze}>
        Analyze Case
      </button>

      {/* OUTPUT */}
      {result && (
        <div className="analysis-output">

          <h3>Summary</h3>
          <p>{result.summary}</p>

          <h3>Key Issues</h3>
          <ul>
            {result.issues.map((issue, index) => (
              <li key={index}>{issue}</li>
            ))}
          </ul>

          <h3>Legal Insight</h3>
          <p>{result.insight}</p>

        </div>
      )}
    </div>
  );
}

export default CaseAnalysis;