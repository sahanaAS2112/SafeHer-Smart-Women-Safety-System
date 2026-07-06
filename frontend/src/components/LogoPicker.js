import React from "react";

const LogoPicker = () => {
  return (
    <div style={styles.container}>
      <div style={styles.logoBox}>
        👩‍🦰
      </div>
      <h2 style={styles.text}>SafeHer</h2>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  logoBox: {
    fontSize: "40px",
    background: "linear-gradient(135deg, #ff4d6d, #4a90e2)",
    padding: "10px 15px",
    borderRadius: "12px",
    color: "white",
  },
  text: {
    margin: 0,
    color: "#ff4d6d",
    fontWeight: "bold",
  },
};

export default LogoPicker;