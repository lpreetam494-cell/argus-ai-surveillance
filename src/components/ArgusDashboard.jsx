import { CameraCard } from "./CameraCard";
import { useState, useEffect } from "react";
export default function ArgusDashboard() {
  const [riskScores, setRiskScores] = useState([]);

  // Simulate AI
  useEffect(() => {
    const interval = setInterval(() => {
      setRiskScores(Array.from({ length: 6 }).map(() => Math.floor(Math.random() * 100)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const focusIndex = riskScores.length
    ? riskScores.indexOf(Math.max(...riskScores))
    : 0;

  return (
    <div style={{ height: "100vh", background: "#0B0F14", color: "white", display: "flex", flexDirection: "column" }}>

      {/* TOP BAR */}
      <div style={{
        height: "60px",
        background: "#121821",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 20px",
        borderBottom: "1px solid #1A2230"
      }}>
        <h2 style={{ color: "#00D4FF" }}>ARGUS 2.0</h2>

        <div style={{ display: "flex", gap: "20px", fontSize: "14px" }}>
          <span style={{ color: "#00FF9C" }}>● ACTIVE</span>
          <span>{new Date().toLocaleTimeString()}</span>
          <span style={{ color: "#FF3B3B" }}>Alerts: 2</span>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ display: "flex", flex: 1 }}>

        {/* LEFT PANEL */}
        <div style={{
          width: "220px",
          background: "#121821",
          padding: "15px",
          borderRight: "1px solid #1A2230"
        }}>
          <h4 style={{ marginBottom: "10px", color: "#aaa" }}>CAMERAS</h4>

          {riskScores.map((r, i) => (
            <div key={i}
              style={{
                padding: "10px",
                marginBottom: "6px",
                background: i === focusIndex ? "#FF3B3B" : "#1A2230",
                borderRadius: "6px",
                fontSize: "13px"
              }}>
              CAM {i + 1} — {r}
            </div>
          ))}
        </div>

        {/* CENTER */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "10px" }}>

          {/* FOCUSED VIEW */}
          <div style={{
            height: "50%",
            background: "#000",
            borderRadius: "10px",
            marginBottom: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid #FF3B3B"
          }}>
            <h2>FOCUSED CAM {focusIndex + 1}</h2>
          </div>

          {/* GRID */}
          <div style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "8px"
          }}>
            {riskScores.map((r, i) => (
              <CameraCard
                key={i}
                id={i + 1}
                risk={r}
                focused={i === focusIndex}
              />
            ))}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div style={{
          width: "260px",
          background: "#121821",
          padding: "15px",
          borderLeft: "1px solid #1A2230"
        }}>
          <h4 style={{ color: "#aaa" }}>AI INSIGHTS</h4>

          <div style={{ marginTop: "10px", background: "#1A2230", padding: "10px", borderRadius: "6px" }}>
            <p style={{ color: "#FF3B3B" }}>THREAT: HIGH</p>
            <p style={{ fontSize: "12px", color: "#aaa" }}>
              Camera {focusIndex + 1} flagged abnormal behavior
            </p>
          </div>

          <h4 style={{ marginTop: "20px", color: "#aaa" }}>EVENT LOG</h4>

          <div style={{ fontSize: "12px", marginTop: "10px", lineHeight: "1.6" }}>
            <p>[22:14] Person detected</p>
            <p>[22:15] Running anomaly</p>
            <p style={{ color: "#FF3B3B" }}>[22:16] ALERT TRIGGERED</p>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div style={{
        height: "50px",
        background: "#121821",
        borderTop: "1px solid #1A2230",
        display: "flex",
        alignItems: "center",
        paddingLeft: "20px",
        fontSize: "13px",
        color: "#aaa"
      }}>
        Timeline — Events visualization here
      </div>
    </div>
  );
}