import { useState } from "react";
import jsPDF from "jspdf";

function Documents() {
  const [docType, setDocType] = useState("");
  const [formData, setFormData] = useState({});
  const [output, setOutput] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const downloadPDF = () => {
  const doc = new jsPDF();

  doc.setFont("Times", "Normal");
  doc.setFontSize(12);

  const lines = doc.splitTextToSize(output, 180);
  doc.text(lines, 10, 10);

  doc.save("law234ai-document.pdf");
};

  const generateDocument = () => {
    if (docType === "tenancy") {
      setOutput(`
TENANCY AGREEMENT

Landlord: ${formData.landlord}
Tenant: ${formData.tenant}
Property: ${formData.property}

This agreement is made under Nigerian law...
      `);
    }

    if (docType === "employment") {
      setOutput(`
EMPLOYMENT CONTRACT

Employer: ${formData.employer}
Employee: ${formData.employee}
Role: ${formData.role}

Terms and conditions apply under Nigerian labor law...
      `);
    }
  };

  return (
    <div>
      <h2>Document Generator</h2>

      {/* SELECT TYPE */}
      <select onChange={(e) => setDocType(e.target.value)}>
        <option value="">Select Document Type</option>
        <option value="tenancy">Tenancy Agreement</option>
        <option value="employment">Employment Contract</option>
      </select>

      {/* FORM */}
      {docType === "tenancy" && (
        <div className="form">
          <input name="landlord" placeholder="Landlord Name" onChange={handleChange} />
          <input name="tenant" placeholder="Tenant Name" onChange={handleChange} />
          <input name="property" placeholder="Property Address" onChange={handleChange} />
        </div>
      )}

      {docType === "employment" && (
        <div className="form">
          <input name="employer" placeholder="Employer Name" onChange={handleChange} />
          <input name="employee" placeholder="Employee Name" onChange={handleChange} />
          <input name="role" placeholder="Job Role" onChange={handleChange} />
        </div>
      )}

      {/* GENERATE BUTTON */}
      <button onClick={generateDocument} className="btn-primary">
        Generate Document
      </button>

      {/* OUTPUT */}
      {output && (
  <div className="document-output">
    <h3>Generated Document</h3>
    <pre>{output}</pre>

    <button className="btn-primary" onClick={downloadPDF}>
      Download as PDF
    </button>
  </div>
)}


    </div>
  );
}

export default Documents;