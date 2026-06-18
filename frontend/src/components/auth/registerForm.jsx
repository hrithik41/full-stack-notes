import { useState } from "react";
import { registerUser } from "../../api.js";
import Button from "../ui/button.jsx";
import Input from "../ui/input.jsx";

export default function RegisterForm({ onRegisterSuccess, onSwitchToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const result = await registerUser(name, email, password);

      if (result.error) {
        setError(result.error);
      } else {
        onRegisterSuccess(result);
      }
    } catch (err) {
      setError("Failed to connect to the server.");
      console.error("Registration connection error:", err);
    }
  };

  return (
    <div className="auth-card">
      <h2>Create Account</h2>
      <p>Sign up to start taking notes</p>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <Input
          label="Full Name"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button type="submit" className="w-full">
          Sign Up
        </Button>
      </form>

      <p className="auth-footer">
        Already have an account?{" "}
        <Button onClick={onSwitchToLogin} variant="link">
          Log In
        </Button>
      </p>
    </div>
  );
}
