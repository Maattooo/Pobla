import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import "../styles/index.css";

interface SignupForm {
  Name: string;
  Username: string;
  Password: string;
}

function Signup() {
  const navigate = useNavigate();
  const [data, setData] = useState<SignupForm>({ Name: "", Username: "", Password: "" });
  const [message, setMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessage("");
    setData({ ...data, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!data.Name || !data.Username || !data.Password) {
      setMessage("Please fill out all fields.");
      return;
    }

    if (data.Password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.Name,
          username: data.Username,
          password: data.Password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Signup failed.");
        return;
      }

      navigate("/Login");

    } catch {
      setMessage("Could not connect to server. Make sure the backend is running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="login-box">
        <div className="login-text">
          <h1>SIGN UP</h1>
        </div>

        {message && (
          <p style={{ color: "var(--toggle-color)", fontSize: "14px", marginTop: "8px" }}>
            {message}
          </p>
        )}

        <div className="inputs">
          <div className="name-input">
            <label htmlFor="Name">Name:</label>
            <input
              type="text"
              id="Name"
              placeholder="Juan"
              value={data.Name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="username-input">
            <label htmlFor="Username">Username:</label>
            <input
              type="text"
              id="Username"
              placeholder="user@name.com"
              value={data.Username}
              onChange={handleChange}
              required
            />
          </div>
          <div className="password-input">
            <label htmlFor="Password">Password:</label>
            <input
              type="password"
              id="Password"
              value={data.Password}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="submit-btn">
          <input
            type="submit"
            value={isLoading ? "Creating account..." : "Sign Up"}
            disabled={isLoading}
          />
        </div>
      </div>
    </form>
  );
}

export default Signup;