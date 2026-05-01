import { useState } from "react";
import jsPDF from "jspdf";

function Drafting() {
  const [docType, setDocType] = useState("");
  const [output, setOutput] = useState("");

  const generateDoc = () => {
    setOutput(`Generated ${docType} under Nigerian law...`);
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text(output, 10, 10);
    doc.save("legal-document.pdf");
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