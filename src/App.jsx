import React, { useState } from "react";
import EmployeeCard from "./components/EmployeeCard";
import AvailabilityPanel from "./components/AvailabilityPanel";

function App() {

  const [employee, setEmployee] = useState({
    name: "Aravind",
    department: "Software Development",
    available: true
  });

  const toggleAvailability = () => {
    setEmployee({
      ...employee,
      available: !employee.available
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Employee Information Viewer</h1>

      <EmployeeCard
        name={employee.name}
        department={employee.department}
      />

      <AvailabilityPanel
        available={employee.available}
        toggleAvailability={toggleAvailability}
      />
    </div>
  );
}

export default App;