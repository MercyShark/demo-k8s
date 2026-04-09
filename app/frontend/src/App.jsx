import React, { useState, useEffect } from "react";

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  card: {
    background: "white",
    borderRadius: "16px",
    padding: "40px",
    maxWidth: "480px",
    width: "90%",
    boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
    textAlign: "center",
  },
  title: { fontSize: "28px", fontWeight: "700", color: "#1a202c", marginBottom: "8px" },
  subtitle: { color: "#718096", marginBottom: "32px", fontSize: "14px" },
  statusBox: {
    background: "#f7fafc",
    borderRadius: "8px",
    padding: "20px",
    marginBottom: "16px",
    border: "1px solid #e2e8f0",
  },
  label: { fontSize: "12px", color: "#a0aec0", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "6px" },
  value: { fontSize: "16px", color: "#2d3748", fontWeight: "500" },
  badge: {
    display: "inline-block",
    background: "#48bb78",
    color: "white",
    borderRadius: "20px",
    padding: "4px 14px",
    fontSize: "13px",
    marginTop: "20px",
  },
  error: { color: "#e53e3e", fontSize: "14px" },
};

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/message")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setError("Could not reach backend"));
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.title}>K8s Demo App GG </div>
        <div style={styles.subtitle}>React + Node.js running in Kubernetes</div>

        {error && <div style={styles.error}>{error}</div>}

        {data && (
          <>
            <div style={styles.statusBox}>
              <div style={styles.label}>Message</div>
              <div style={styles.value}>{data.message}</div>
            </div>
            <div style={styles.statusBox}>
              <div style={styles.label}>Version</div>
              <div style={styles.value}>{data.version}</div>
            </div>
            <div style={styles.statusBox}>
              <div style={styles.label}>Served by Pod</div>
              <div style={styles.value}>{data.hostname}</div>
            </div>
            <div style={styles.badge}>Backend Connected</div>
          </>
        )}
      </div>
    </div>
  );
}
