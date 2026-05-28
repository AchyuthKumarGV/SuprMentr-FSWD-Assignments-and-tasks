import { useState } from "react";
import "./signup.css";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const validateForm = () => {
    if (!email.includes("@")) {
      setMessage("❌ Invalid email");
      return;
    }

    if (password.length < 6) {
      setMessage("❌ Password must be at least 6 characters");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setMessage("❌ Password must contain a capital letter");
      return;
    }

    if (!/[0-9]/.test(password)) {
      setMessage("❌ Password must contain a number");
      return;
    }

    setMessage("✅ Signup Successful!");
  };

  return (
    <div className="form">
      <h2>Signup Form</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={validateForm}>Signup</button>

      <p>{message}</p>
    </div>
  );
}

export default Signup;