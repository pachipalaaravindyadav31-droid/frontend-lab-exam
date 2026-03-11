import React from "react";

function AvailabilityPanel({ available, toggleAvailability }) {

  return (
    <div style={{
      border: "1px solid gray",
      padding: "20px",
      width: "300px",
      margin: "20px auto",
      borderRadius: "10px"
    }}>
      <h3>Availability Status</h3>

      <p>
        Status: {available ? "Available" : "Not Available"}
      </p>

      <button onClick={toggleAvailability}>
        Toggle Availability
      </button>

    </div>
  );
}

export default AvailabilityPanel;