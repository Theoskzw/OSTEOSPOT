import { useState } from "react";
import users from "../data/users.json";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const valid = users.find(
      u => u.username === username && u.password === password
    );

    if (valid) {
      localStorage.setItem("loggedIn", "true");
      navigate("/home");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="login-page">
      <form className="login-card">
        <h1>Fracture Detection</h1>
        <p>Sign in to continue</p>

        <input
          placeholder="Username"
          onChange={e => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Sign in</button>

        {error && <span className="error">{error}</span>}
      </form>
    </div>
  );
}
