import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleClose = () => {
    navigate("/");
  };

  const goToSignUp = () => {
    navigate("/signup");
  };

  const LoginMe = async (e) => {
    e.preventDefault();

    console.log("Login button clicked");
    console.log("Email:", email);
    console.log("Password:", password);

    try {
      const response = await fetch("https://guest-io-2.onrender.com/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      console.log("Login response data:", data);
      if (response.ok) {
        alert("Login Success!");
        localStorage.setItem("token", data.token);
        localStorage.setItem("userEmail", email);
        navigate("/");
        await window.location.reload();// or wherever you want
      } else {
        alert(data.message || "Login Failed");
      }
    } catch (error) {
      console.log("Login error:", error);
    }
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
      style={{
        background: "rgba(0,0,0,0.5)",
        zIndex: 1050,
        padding: "20px",
      }}
    >
      <div
        className="bg-white shadow-lg rounded p-4 p-md-5 position-relative w-100"
        style={{ maxWidth: "450px" }}
      >
        <button
          className="btn-close position-absolute"
          style={{ right: "20px", top: "20px" }}
          onClick={handleClose}
        ></button>

        <h2 className="text-center text-primary fw-bold">Welcome Back</h2>
        <p className="text-center text-muted mb-4">
          Login to continue your journey.
        </p>

        <form onSubmit={LoginMe}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control py-2"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control py-2"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2">
            Login
          </button>
        </form>

        <p className="text-center mt-4">
          Don’t have an account?{" "}
          <span
            className="fw-bold text-primary text-decoration-none"
            style={{ cursor: "pointer" }}
            onClick={goToSignUp}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
