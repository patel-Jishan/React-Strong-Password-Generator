import { useState } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(6);
  const [Numbers, setNumbers] = useState(false);
  const [Uppercase, setUppercase] = useState(false);
  const [Symbols, setSymbols] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    if (length < 6) {
      alert("Password length must be at least 6");
      return;
    }

    let lowercase = "abcdefghijklmnopqrstuvwxyz";
    let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let numbers = "0123456789";
    let symbols = "!@#$%^&*";

    let allChars = lowercase;
    let generated = [];

    if (Uppercase) {
      allChars += uppercase;
      generated.push(
        uppercase[Math.floor(Math.random() * uppercase.length)]
      );
    }

    if (Numbers) {
      allChars += numbers;
      generated.push(
        numbers[Math.floor(Math.random() * numbers.length)]
      );
    }

    if (Symbols) {
      allChars += symbols;
      generated.push(
        symbols[Math.floor(Math.random() * symbols.length)]
      );
    }

    while (generated.length < length) {
      generated.push(
        allChars[Math.floor(Math.random() * allChars.length)]
      );
    }

    generated = generated.sort(() => Math.random() - 0.5);

    setPassword(generated.join(""));
  };

  return (
    <div className="container">
      <h2>Strong Password Generator</h2>

      <label>Password Length:</label>
      <input
        type="number"
        min="6"
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
      />

      <div className="checkbox-group">
        <input
          type="checkbox"
          checked={Numbers}
          onChange={() => setNumbers(!Numbers)}
        />
        <label>Include Numbers (0-9)</label>
      </div>

      <div className="checkbox-group">
        <input
          type="checkbox"
          checked={Uppercase}
          onChange={() => setUppercase(!Uppercase)}
        />
        <label>Include Uppercase Letters (A-Z)</label>
      </div>

      <div className="checkbox-group">
        <input
          type="checkbox"
          checked={Symbols}
          onChange={() => setSymbols(!Symbols)}
        />
        <label>Include Special Characters (!@#$)</label>
      </div>

      <button onClick={generatePassword}>
        Generate Password
      </button>

      <div className="password-display">
        <label>Generated Password:</label>
        <input type="text" value={password} readOnly />
      </div>
    </div>
  );
}

export default App;
