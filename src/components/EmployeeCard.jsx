import React from "react";

function EmployeeCard({ name, department }) {
  return (
    <div style={{
      border: "1px solid black",
      padding: "20px",
      width: "300px",
      margin: "20px auto",
      borderRadius: "10px"
    }}>
      <h2>Employee Details</h2>
      <p><b>Name:</b> {name}</p>
      <p><b>Department:</b> {department}</p>
    </div>
  );
}

export default EmployeeCard;