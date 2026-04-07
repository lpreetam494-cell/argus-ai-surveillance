import { useState, useEffect } from "react";

export function CameraCard({ id, risk, focused }) {
  const [buffer, setBuffer] = useState([]);
  const [isLive, setIsLive] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBuffer(prev => {
        const newFrame = `Frame ${Date.now()}`;
        const updated = [...prev, newFrame].slice(-30);

        if (isLive) {
          setIndex(updated.length - 1);
        }

        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isLive]);

  const rewind = () => {
    setIsLive(false);
    setIndex(prev => Math.max(prev - 5, 0));
  };

  const goLive = () => {
    setIsLive(true);
    setIndex(buffer.length - 1);
  };

  return (
    <div style={{
      position: "relative",
      background: "#000",
      border: focused ? "2px solid red" : "1px solid #1A2230",
      borderRadius: "8px",
      padding: "10px"
    }}>
      <div style={{ color: "#666", textAlign: "center" }}>
        {buffer[index] || "Loading..."}
      </div>

      {/* Controls */}
      <div style={{ position: "absolute", bottom: 5, left: 5 }}>
        <button onClick={() => setIsLive(false)}>⏸</button>
        <button onClick={rewind}>⏪</button>
        <button onClick={goLive}>🔴</button>
      </div>

      <div style={{ position: "absolute", top: 5, left: 5 }}>
        CAM {id}
      </div>

      <div style={{
        position: "absolute",
        top: 5,
        right: 5,
        color: risk > 70 ? "red" : "lime"
      }}>
        {risk}
      </div>
    </div>
  );
}