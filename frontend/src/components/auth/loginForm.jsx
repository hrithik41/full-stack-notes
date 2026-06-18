import { useState } from "react";
import { loginUser } from "../../api.js";
import Button from "../ui/button.jsx";
import Input from "../ui/input.jsx";

export default function LoginForm({ onLoginSuccess, onSwitchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const result = await loginUser(email, password);

      if (result.error) {
        setError(result.error);
      } else {
        onLoginSuccess(result.user);
      }
    } catch (err) {
      console.error("Login connection error:", err);
      setError("Failed to connect to the server.");
    }
  };

  return (
    <div className="auth-card">
      <h2>Welcome Back</h2>
      <p>Log in to access your notes</p>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button type="submit" className="w-full">
          Log In
        </Button>
      </form>

      <p className="auth-footer">
        Don't have an account?{" "}
        <Button onClick={onSwitchToRegister} variant="link">
          Sign Up
        </Button>
      </p>
    </div>
  );
}
