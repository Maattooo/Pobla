import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.ts";
import "../styles/login.css";

interface ValidationErrors {
  username?: string;
  password?: string;
}

function Login() {
  const { login, isLoading, isAuthenticated, error, clearError } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    if (isAuthenticated) navigate("/dashboard", { replace: true });
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (error) clearError();
    setValidationErrors({});
  }, [username, password]);

  function validate(): boolean {
    const errors: ValidationErrors = {};
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (!trimmedUsername) {
      errors.username = "Username is required.";
    } else if (trimmedUsername.length < 3) {
      errors.username = "Username must be at least 3 characters.";
    }

    if (!trimmedPassword) {
      errors.password = "Password is required.";
    } else if (trimmedPassword.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    try {
      await login(username.trim(), password.trim());
      navigate("/dashboard", { replace: true });
    } catch {
      // Error is set inside AuthContext
    }
  }

  return (
    <div className="login-page">
      <div className="login-box">
        <div className="login-text">
          <h1>LOG IN</h1>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="inputs">

            <div className="username-input">
              <label htmlFor="username">Username:</label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                disabled={isLoading}
                aria-describedby={validationErrors.username ? "username-error" : undefined}
              />
              {validationErrors.username && (
                <span id="username-error" className="error-msg">
                  {validationErrors.username}
                </span>
              )}
            </div>

            <div className="password-input">
              <label htmlFor="password">Password:</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                disabled={isLoading}
                aria-describedby={validationErrors.password ? "password-error" : undefined}
              />
              {validationErrors.password && (
                <span id="password-error" className="error-msg">
                  {validationErrors.password}
                </span>
              )}
            </div>

          </div>

          {error && <p className="error-msg" role="alert">{error}</p>}

          <div className="submit-btn">
            <button type="submit" disabled={isLoading}>
              {isLoading ? "Logging in…" : "Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;