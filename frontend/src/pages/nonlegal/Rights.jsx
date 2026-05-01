import { useState } from "react";

function Rights() {
  const [activeIndex, setActiveIndex] = useState(null);

  const rightsData = [
    {
      title: "Arrest Rights",
      content:
        "Under Nigerian law, you have the right to remain silent, consult a lawyer, and be informed of the reason for your arrest."
    },
    {
      title: "Police Search",
      content:
        "Police generally require a warrant to search your property unless there are exceptional circumstances."
    },
    {
      title: "Tenant Rights",
      content:
        "Tenants are entitled to proper notice before eviction and protection from unlawful eviction."
    },
    {
      title: "Employment Rights",
      content:
        "Employees are entitled to fair wages, safe working conditions, and protection from wrongful termination."
    }
  ];

  const toggleCard = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div>
      <h2>Know Your Rights</h2>

      <div className="rights-container">
        {rightsData.map((item, index) => (
          <div key={index} className="rights-card">

            <div
              className="rights-header"
              onClick={() => toggleCard(index)}
            >
              <h3>{item.title}</h3>
              <span>{activeIndex === index ? "-" : "+"}</span>
            </div>

            {activeIndex === index && (
              <p className="rights-content">{item.content}</p>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}

export default Rights;