// form.jsx
import React, { useState } from "react";

const Form = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Email:", email);
    console.log("Password:", password);

    setSuccess(true);

    setEmail("");
    setPassword("");
  };

  return (
    <div style={{ width: "300px", margin: "auto" }}>
      <h2>Sign In</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginBottom: "10px", width: "100%", padding: "8px" }}
          required
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ marginBottom: "10px", width: "100%", padding: "8px" }}
          required
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "purple",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Sign In
        </button>
      </form>

      {success && (
        <p style={{ color: "green", marginTop: "10px" }}>
          ✅ Sign in successful!
        </p>
      )}
    </div>
  );
};

export default Form;
