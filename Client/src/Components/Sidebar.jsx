import { BarChart, File, Home, MenuIcon, Settings } from "lucide-react";
import React, { useState } from "react";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const styles = {
    container: {
      display: "flex",
    },
    menuBtn: {
      position: "fixed",
      top: "10px",
      left: "10px",
      background: "white",
      border: "1px solid #ddd",
      borderRadius: "5px",
      padding: "6px",
      cursor: "pointer",
      zIndex: 1000,
    },
    sidebar: {
      width: isOpen ? "200px" : "60px",
      backgroundColor: "#f5f5f5",
      transition: "width 0.3s ease",
      paddingTop: "50px",
      display: "flex",
      flexDirection: "column",
      alignItems: isOpen ? "flex-start" : "center",
      gap: "10px",
    },
    item: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      cursor: "pointer",
      padding: "8px",
      width: "100%",
    },
    label: {
      whiteSpace: "nowrap",
    },
  };

  const items = [
    { name: "Dashboard", icon: Home },
    { name: "Insights", icon: BarChart },
    { name: "Reports", icon: File },
    { name: "Settings", icon: Settings },
  ];

  return (
    <div style={styles.container}>
      <button style={styles.menuBtn} onClick={() => setIsOpen(!isOpen)}>
        <MenuIcon size={20} />
      </button>

      {/* Sidebar */}
      <div style={styles.sidebar}>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, width: "100%" }}>
          {items.map((t, index) => (
            <li key={index} style={styles.item}>
              <div
                tabIndex={0}
                onFocus={() => setIsOpen(true)}
                onBlur={() => setIsOpen(false)}
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <t.icon size={20} />
                {isOpen && <span style={styles.label}>{t.name}</span>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;
