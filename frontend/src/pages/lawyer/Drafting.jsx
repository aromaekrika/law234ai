import { useState } from "react";
import jsPDF from "jspdf";

function Drafting() {
  const [docType, setDocType] = useState("");
  const [output, setOutput] = useState("");

  const generateDoc = () => {
    setOutput(`Generated ${docType} under Nigerian law...`);
  };



  const generateDraft = async () => {
  try {
    const res = await fetch("http://127.0.0.1:8000/draft", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: `Draft a professional Nigerian legal document:
        
        Type: ${docType}
        Details: ${details}
        
        Make it formal and complete.`
      })
    });

    const data = await res.json();
    setDraft(data.response);

  } catch {
    setDraft("Failed to generate document.");
  }
};

const downloadPDF = async () => {
  const res = await fetch("http://127.0.0.1:8000/draft-pdf", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      content: draft
    })
  });

  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "legal_document.pdf";
  a.click();
};

  return (
    <div>

      <h2>Document Drafting</h2>

      {/* SELECT */}
      <select onChange={(e) => setDocType(e.target.value)}>
        <option>Select Document</option>
        <option>Contract Agreement</option>
        <option>Legal Notice</option>
        <option>Affidavit</option>
        <option>Court Motion</option>
        <option>NDA</option>
      </select>

      <button className="btn-primary" onClick={generateDoc}>
        Generate
      </button>

      {/* EDITABLE OUTPUT */}
      {output && (
        <div className="draft-output">

          <textarea
            value={output}
            onChange={(e) => setOutput(e.target.value)}
          />

          <button onClick={downloadPDF} className="btn-primary">
            Download PDF
          </button>

        </div>
      )}

    </div>
  );
}

export default Drafting;