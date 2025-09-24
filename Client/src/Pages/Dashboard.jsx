import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchId, setSearchId] = useState("");
  const navigate = useNavigate();

  const styles = {
    container: {
      backgroundColor: "white",
      minHeight: "82vh",
      width: "90vw",
      padding: "2rem",
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
      overflowY: "auto",
    },
    searchContainer: { display: "flex", gap: "0.5rem", marginBottom: "1rem" },
    input: { padding: "0.5rem", fontSize: "1rem", flex: 1 },
    button: { padding: "0.5rem 1rem", fontSize: "1rem", cursor: "pointer", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px" },
    cardsWrapper: { display: "flex", flexWrap: "wrap", gap: "1rem" },
    card: {
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "1rem",
      width: "220px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      backgroundColor: "#f9f9f9",
      transition: "transform 0.2s",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      cursor: "pointer",
    },
    name: { fontSize: "1.1rem", fontWeight: "bold", marginBottom: "0.5rem" },
    info: { margin: "0.2rem 0", fontSize: "0.9rem" },
    cardButtons: { display: "flex", justifyContent: "space-between", marginTop: "0.5rem" },
    deleteButton: { padding: "0.3rem 0.5rem", fontSize: "0.8rem", backgroundColor: "#dc3545", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" },
    editButton: { padding: "0.3rem 0.5rem", fontSize: "0.8rem", backgroundColor: "#ffc107", color: "#333", border: "none", borderRadius: "4px", cursor: "pointer" },
  };

  // Fetch all employees
  const fetchAllEmployees = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://dummy.restapiexample.com/api/v1/employees");
      const result = await response.json();
      if (result.status === "success") {
        setData(result.data);
        setFilteredData(result.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllEmployees();
  }, []);

  // Client-side filter
  const handleSearch = () => {
    if (!searchId) return setFilteredData(data);
    const filtered = data.filter((emp) => emp.id === Number(searchId));
    setFilteredData(filtered);
  };

  // Navigate to detail page
  const handleCardClick = (employee) => {
    navigate("/employee-detail", { state: { employee } });
  };

  // Delete employee from frontend state
  const handleDelete = (id) => {
    const updatedData = data.filter((emp) => emp.id !== id);
    setData(updatedData);
    setFilteredData(updatedData);
  };

  if (loading)
    return (
      <div style={{ width: "90vw", minHeight: "82vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <h1>Loading...</h1>
      </div>
    );

  return (
    <div style={styles.container}>
      {/* Heading & Instructions */}
      <div style={{ marginBottom: "1rem" }}>
        <h1>Employee Dashboard</h1>
        <p>
          Search employees by ID, click a card to see details, delete or edit employees.
        </p>
      </div>

      {/* Search */}
      <div style={styles.searchContainer}>
        <input type="number" placeholder="Enter employee ID" value={searchId} onChange={(e) => setSearchId(e.target.value)} style={styles.input} />
        <button style={styles.button} onClick={handleSearch}>Search</button>
      </div>

      {/* Employee Cards */}
      <div style={styles.cardsWrapper}>
        {filteredData.length > 0 ? (
          filteredData.map((emp) => (
            <div key={emp.id} style={styles.card}>
              <div onClick={() => handleCardClick(emp)}>
                <div style={styles.name}>{emp.employee_name}</div>
                <div style={styles.info}>💼 Salary: ${emp.employee_salary}</div>
                <div style={styles.info}>🎂 Age: {emp.employee_age}</div>
              </div>

              {/* Buttons */}
              <div style={styles.cardButtons}>
                <button style={styles.deleteButton} onClick={() => handleDelete(emp.id)}>Delete</button>
                <button style={styles.editButton} onClick={() => alert("Edit button clicked")}>Edit</button>
              </div>
            </div>
          ))
        ) : (
          <p>No employee found</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
