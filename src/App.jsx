import { useState } from "react";
import "./App.css";
import { callRSA } from "./api";

function App() {
  const [value, setValue] = useState("");
  const [key, setKey] = useState("");
  const [n, setN] = useState("");
  const [result, setResult] = useState("");
  function modPow(base, exponent, modulus) {
    if (modulus === 1n) return 0n;

    let result = 1n;
    base = base % modulus;

    while (exponent > 0n) {
      if (exponent % 2n === 1n) {
        result = (result * base) % modulus;
      }
      exponent = exponent / 2n;
      base = (base * base) % modulus;
    }

    return result;
  }

  const handleSubmit = () => {
    try {
      const valueBig = BigInt(value);
      const keyBig = BigInt(key);
      const nBig = BigInt(n);

      const output = modPow(valueBig, keyBig, nBig);

      setResult(output.toString());
    } catch (err) {
      setResult("Invalid input");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🔐 RSA Tool</h1>

        <div className="input-group">
          <label>Value (message / cipher)</label>
          <input
            type="text"
            placeholder="Enter value"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Key (e or d)</label>
          <input
            type="text"
            placeholder="Enter key"
            value={key}
            onChange={(e) => setKey(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Modulus (n)</label>
          <input
            type="text"
            placeholder="Enter modulus"
            value={n}
            onChange={(e) => setN(e.target.value)}
          />
        </div>

        <button onClick={handleSubmit}>Compute</button>

        {result && (
          <div className="result">
            <strong>Result</strong>
            {result}
          </div>
        )}
      </div>
      <div className="credit">
        Built by{" "}
        <a
          href="https://github.com/N4m4n"
          target="_blank"
          rel="noopener noreferrer"
        >
          Naman
        </a>
        {" • "}
        <a
          href="https://github.com/N4m4n/rsafrontend"
          target="_blank"
          rel="noopener noreferrer"
        >
          Repo
        </a>
      </div>
    </div>
  );
}

export default App;
