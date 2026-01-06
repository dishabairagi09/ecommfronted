import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      await axios.post("http://localhost:8080/api/auth/signup", {
        name,
        email,
        password
      });

      alert("Signup successful!");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data || "Signup failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h4 className="text-center mb-3">Signup</h4>

              <input
                className="form-control mb-2"
                placeholder="Full Name"
                value={name}
                onChange={e => setName(e.target.value)}
              />

              <input
                className="form-control mb-2"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />

              <input
                type="password"
                className="form-control mb-3"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />

              <button
                className="btn btn-primary w-100"
                onClick={handleSignup}
              >
                Create Account
              </button>

              <p className="text-center mt-3">
                Already have an account?{" "}
                <span
                  className="text-primary"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate("/login")}
                >
                  Login
                </span>
              </p>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
