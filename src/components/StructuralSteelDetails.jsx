import React from "react";
export const StructuralSteelDetails = ({ engineerName = "John Doe", date = "Oct 24, 2025" }) => {
  const steelItems = [
    { id: "1.1", description: "hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis.", status: "close" },
    { id: "1.2", description: "hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis.", status: "na" },
    { id: "1.3", description: "hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis.", status: "green" },
  ];

  const getStatusImage = (status) => {
    switch (status) {
      case "close":
        return "🔴"; 
      case "na":
        return "⚪"; 
      case "green":
        return "🟢"; 
      default:
        return "⚫";
    }
  };

  return (
    <div className="structural-steel-text-sec">
      <h4 className="sub-heading">Structural Steel Details</h4>
      <div className="structural-pro">
        <span>
          <span className="structural-pro-img">👤</span>
          <p>{engineerName}</p>
        </span>
        <span>
          <span>📅</span>
          <p>{date}</p>
        </span>
      </div>
      <div className="steel-frame-sec">
        <h5 className="sub-heading">Steel Frame Erection Details</h5>
        <div className="steel-frame-scroll frame-scroll">
          {steelItems.map((item, index) => (
            <div key={index} className={`inspector-sec ${index > 0 ? "mt-2" : ""}`}>
              <span className="status-icon">{getStatusImage(item.status)}</span>
              <p>
                <strong>{item.id}</strong> {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StructuralSteelDetails;