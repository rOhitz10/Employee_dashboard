import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function EmployeeDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const { employee } = location.state || {};

  if (!employee) {
    return (
      <div style={{ padding: "2rem" }}>
        <h1>No employee data available</h1>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>{employee.employee_name}</h1>
      <p>💼 Salary: ${employee.employee_salary}</p>
      <p>🎂 Age: {employee.employee_age}</p>
      <p>ID: {employee.id}</p>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
}

export default EmployeeDetail;
