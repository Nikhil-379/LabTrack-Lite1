import { useState } from "react";

export default function Login({ setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    let role = "User";

    if (email === "admin@test.com") role = "Admin";
    else if (email === "engineer@test.com") role = "Engineer";
    else if (email === "tech@test.com") role = "Technician";

    localStorage.setItem("role", role);
    setRole(role);
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>LabTrack Lite</h2>
        <p className="login-subtitle">Sign in to your account</p>

        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="login-btn" onClick={login}>
          Login
        </button>

        <div className="login-hint">
          
        </div>
      </div>
    </div>
  );
}
