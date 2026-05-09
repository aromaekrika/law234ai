import { useState } from "react";

function Cases() {
  const [cases, setCases] = useState([
    {
      id: 1,
      title: "Tenant Dispute",
      client: "John Doe",
      status: "Open",
      date: "2026-04-12"
    }
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    client: "",
    status: "",
    date: ""
  });

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ADD CASE
  const addCase = () => {
    const newCase = {
      ...formData,
      id: Date.now()
    };

    setCases([...cases, newCase]);
    resetForm();
  };

  // EDIT CASE
  const updateCase = () => {
    const updated = cases.map((c) =>
      c.id === selectedCase.id ? { ...formData, id: c.id } : c
    );

    setCases(updated);
    resetForm();
  };

  // DELETE
  const deleteCase = (id) => {
    setCases(cases.filter((c) => c.id !== id));
    setSelectedCase(null);
  };

  // RESET
  const resetForm = () => {
    setFormData({ title: "", client: "", status: "", date: "" });
    setShowModal(false);
    setEditMode(false);
    setSelectedCase(null);
  };

  // STATUS COLOR
  const getStatusClass = (status) => {
    const s = status.toLowerCase();
    if (s.includes("open")) return "open";
    if (s.includes("progress")) return "progress";
    if (s.includes("closed")) return "closed";
    return "default";
  };

  // FILTER LOGIC
  const filteredCases = cases.filter((c) => {
    return (
      c.title.toLowerCase().includes(search.toLowerCase()) &&
      (filter ? c.status.toLowerCase().includes(filter.toLowerCase()) : true)
    );
  });

  return (
    <div>
      <h2>Case Management</h2>

      {/* SEARCH + FILTER */}
      <div className="case-controls">
        <input
          placeholder="Search cases..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="open">Open</option>
          <option value="progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>

        <button className="btn-primary" onClick={() => setShowModal(true)}>
          Add Case
        </button>
      </div>

      {/* TABLE */}
      <table className="cases-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Client</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {filteredCases.map((c) => (
            <tr key={c.id} onClick={() => setSelectedCase(c)}>
              <td>{c.title}</td>
              <td>{c.client}</td>
              <td>
                <span className={`status-badge ${getStatusClass(c.status)}`}>
                  {c.status}
                </span>
              </td>
              <td>{c.date}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ADD / EDIT MODAL */}
      {(showModal || editMode) && (
        <div className="modal-overlay">
          <div className="modal">

            <h3>{editMode ? "Edit Case" : "Add Case"}</h3>

            <input name="title" placeholder="Case Title" value={formData.title} onChange={handleChange} />
            <input name="client" placeholder="Client Name" value={formData.client} onChange={handleChange} />
            <input name="status" placeholder="Status" value={formData.status} onChange={handleChange} />
            <input name="date" type="date" value={formData.date} onChange={handleChange} />

            <button className="btn-primary" onClick={editMode ? updateCase : addCase}>
              {editMode ? "Update Case" : "Save Case"}
            </button>

            <button onClick={resetForm}>Cancel</button>

          </div>
        </div>
      )}

      {/* VIEW MODAL */}
      {selectedCase && !editMode && (
        <div className="modal-overlay">
          <div className="modal">

            <h3>Case Details</h3>

            <p><strong>Title:</strong> {selectedCase.title}</p>
            <p><strong>Client:</strong> {selectedCase.client}</p>
            <p><strong>Status:</strong> {selectedCase.status}</p>
            <p><strong>Date:</strong> {selectedCase.date}</p>

            <button onClick={() => {
              setEditMode(true);
              setFormData(selectedCase);
            }}>
              Edit
            </button>

            <button onClick={() => deleteCase(selectedCase.id)}>
              Delete
            </button>

            <button onClick={() => setSelectedCase(null)}>
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Cases;