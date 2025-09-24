import React from 'react'
import {Bell, User} from 'lucide-react'
function Header({title}) {
 const styles = {
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 20px",
      backgroundColor: "#f5f5f5",

    },
    logo: {
      margin:"5px 0px 0px 60px",
      fontSize: "20px",
      fontWeight: "bold",
      color: "#333",
    },
    icons: {
      display: "flex",
      gap: "15px",
      alignItems: "center",
    },
    icon: {
      cursor: "pointer",
      color: "#555",
      transition: "color 0.2s",
    },
  };

  return (
    <header style={styles.header}>
      <div style={styles.logo}>{title}</div>
      <div style={styles.icons}>
        <Bell size={22} style={styles.icon} />
        <User size={22} style={styles.icon} />
      </div>
    </header>
  );
}



export default Header
