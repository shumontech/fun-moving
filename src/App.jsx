import { useState } from "react";
import "./App.css";

function App() {
  const [isOn, setIsOn] = useState(false);
  const [power, setPower] = useState(20); // light power

  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: "black",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
      }}
    >
      {/* Light */}
      <div
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          backgroundColor: isOn ? "yellow" : "black",
          border: "4px solid orange",
          boxShadow: isOn ? `0 0 ${power}px yellow` : "none",
          transition: "0.3s",
        }}
      ></div>

      {/* Switch */}
      <button
        onClick={() => setIsOn(!isOn)}
        style={{
          padding: "12px 30px",
          fontSize: "18px",
          cursor: "pointer",
          borderRadius: "8px",
          border: "none",
          backgroundColor: isOn ? "white" : "red",
          color: isOn ? "black" : "white",
        }}
      >
        {isOn ? "Switch OFF" : "Switch ON"}
      </button>

      {/* Power Button */}
      <button
        onClick={() => setPower(power + 10)}
        disabled={!isOn}
        style={{
          padding: "10px 25px",
          fontSize: "16px",
          cursor: isOn ? "pointer" : "not-allowed",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "orange",
          color: "black",
        }}
      >
        Increase Power 🔆
      </button>
    </div>
  );
}

export default App;
