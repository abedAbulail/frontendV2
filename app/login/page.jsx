"use client";

import { useState } from "react";

export default function AuthPages() {
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
    key:""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
    setSuccess("");
  };

  const handleLogin = async () => {
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("https://backendv2-1-dvj0.onrender.com/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });
    
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Store JWT token in memory (state)
      setSuccess("Login successful! Redirecting...");
      
      // Store token in memory - you might want to use a state management solution
      // For demonstration, storing in a variable
    //   const token = data.access_token;
      console.log("Token received:", data.access_token);

      localStorage.setItem("token", data.access_token)
      
      // Redirect to dashboard or home page
      setTimeout(() => {
        window.location.href = "/";
        console.log("Would redirect to dashboard");
      }, 1500);
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async () => {
    setIsLoading(true);
    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("https://backendv2-1-dvj0.onrender.com/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          
          email: formData.email,
          password: formData.password,
          username: formData.name,
          colliction_name:formData.key
        }),
      });


      console.log(res)
      const data = await res.json();


      if (!res.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setSuccess("Registration successful! Please login.");
      setTimeout(() => {
        setIsLogin(true);
        setFormData({ email: formData.email, password: "", confirmPassword: "", name: "" });
      }, 2000);
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setFormData({ email: "", password: "", confirmPassword: "", name: "" });
    setError("");
    setSuccess("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      if (isLogin) {
        handleLogin();
      } else {
        handleRegister();
      }
    }
  };

  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <style>{`
        body {
          background-color: #0d1117;
          color: #c9d1d9;
        }
        .bg-dark-custom {
          background-color: #161b22;
        }
        .card-dark {
          background-color: #161b22;
          border-color: #30363d;
        }
        .form-control-dark {
          background-color: #0d1117;
          border-color: #30363d;
          color: #c9d1d9;
        }
        .form-control-dark:focus {
          background-color: #0d1117;
          border-color: #58a6ff;
          color: #c9d1d9;
          box-shadow: 0 0 0 0.25rem rgba(88, 166, 255, 0.25);
        }
        .form-control-dark::placeholder {
          color: #8b949e;
        }
        .btn-primary {
          background-color: #080844;
          color: #EA7946;
          border: none;
        }
        .btn-primary:hover {
          background-color: rgb(11, 11, 86);
          color: #EA7946;
        }
        .btn-primary:disabled {
          background-color: #161b22;
          color: #8b949e;
        }
        .colorTheme {
          color: #EA7946;
        }
        .text-muted-dark {
          color: #8b949e !important;
        }
        .btn-link-custom {
          color: #EA7946;
          text-decoration: none;
          background: none;
          border: none;
          padding: 0;
        }
        .btn-link-custom:hover {
          color: #ff9966;
          text-decoration: underline;
        }
        .min-vh-100 {
          min-height: 100vh;
        }
      `}</style>

      <div className="min-vh-100 bg-dark-custom d-flex align-items-center justify-content-center py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-5 col-md-7">
              {/* Header */}
              <div className="text-center mb-4">
                <h1 className="display-5 fw-bold colorTheme mb-2">
                  {isLogin ? "Welcome Back" : "Create Account"}
                </h1>
                <p className="text-muted-dark">
                  {isLogin
                    ? "Sign in to continue to your account"
                    : "Sign up to get started"}
                </p>
              </div>

              {/* Auth Card */}
              <div className="card card-dark shadow-lg">
                <div className="card-body p-4">
                  {error && (
                    <div className="alert alert-danger" role="alert">
                      {error}
                    </div>
                  )}
                  {success && (
                    <div className="alert alert-success" role="alert">
                      {success}
                    </div>
                  )}

                  <div>
                    {!isLogin && (
                      <>
                        <div className="mb-3">
                          <label htmlFor="name" className="form-label text-light">
                            Full Name
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-dark"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            onKeyPress={handleKeyPress}
                            placeholder="Enter your name"
                            disabled={isLoading}
                          />
                        </div>
                        <div className="mb-3">
                          <label htmlFor="key" className="form-label text-light">
                            Colliction Name
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-dark"
                            id="key"
                            name="key"
                            value={formData.key}
                            onChange={handleInputChange}
                           
                            placeholder="Enter your key"
                            disabled={isLoading}
                          />
                        </div>
                      </>
                    )}

                    <div className="mb-3">
                      <label htmlFor="email" className="form-label text-light">
                        Email Address
                      </label>
                      <input
                        type="email"
                        className="form-control form-control-dark"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                        placeholder="Enter your email"
                        disabled={isLoading}
                      />
                    </div>

                    <div className="mb-3">
                      <label
                        htmlFor="password"
                        className="form-label text-light"
                      >
                        Password
                      </label>
                      <input
                        type="password"
                        className="form-control form-control-dark"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                        placeholder="Enter your password"
                        disabled={isLoading}
                      />
                    </div>

                    {!isLogin && (
                      <div className="mb-3">
                        <label
                          htmlFor="confirmPassword"
                          className="form-label text-light"
                        >
                          Confirm Password
                        </label>
                        <input
                          type="password"
                          className="form-control form-control-dark"
                          id="confirmPassword"
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          onKeyPress={handleKeyPress}
                          placeholder="Confirm your password"
                          disabled={isLoading}
                        />
                      </div>
                    )}

             

                    <button
                      type="button"
                      className="btn btn-primary btn-lg w-100 mt-3"
                      onClick={isLogin ? handleLogin : handleRegister}
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          ></span>
                          {isLogin ? "Signing in..." : "Creating account..."}
                        </>
                      ) : isLogin ? (
                        "Sign In"
                      ) : (
                        "Sign Up"
                      )}
                    </button>
                  </div>

                  <div className="text-center mt-4">
                    <span className="text-muted-dark">
                      {isLogin
                        ? "Don't have an account?"
                        : "Already have an account?"}
                    </span>
                    <button
                      type="button"
                      className="btn btn-link btn-link-custom ms-2"
                      onClick={toggleAuthMode}
                      disabled={isLoading}
                    >
                      {isLogin ? "Sign Up" : "Sign In"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Footer Info */}
              <div className="text-center mt-4">
                <small className="text-muted-dark">
                  By continuing, you agree to our Terms of Service and Privacy
                  Policy
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}