import { useState } from "react";
import "./App.css";
import { callRSA } from "./api";

function App() {
  const [value, setValue] = useState("");
  const [key, setKey] = useState("");
  const [n, setN] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = async () => {
    try {
      const output = await callRSA(value, key, n);
      setResult(output);
    } catch (err) {
      setResult("Error: " + err.message);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🔐 RSA Tool</h1>

        <input
          type="number"
          placeholder="Value (message/cipher)"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />

        <input
          type="number"
          placeholder="Key (e or d)"
          value={key}
          onChange={(e) => setKey(e.target.value)}
        />

        <input
          type="number"
          placeholder="Modulus (n)"
          value={n}
          onChange={(e) => setN(e.target.value)}
        />

        <button onClick={handleSubmit}>Compute</button>

        {result && (
          <div className="result">
            <strong>Result:</strong> {result}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
