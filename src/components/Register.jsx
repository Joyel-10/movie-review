import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";
import { registerAPI, loginAPI } from "../services/allApi";

function Register() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const { email, password } = formData;

    if (!email || !password) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    try {
      // Check if user already exists
      const existingUserResponse = await loginAPI(email, password);
      if (existingUserResponse?.data?.length > 0) {
        setError("An account with this email already exists.");
        setLoading(false);
        return;
      }

      // Register new user
      const registrationResponse = await registerAPI(formData);
      if (registrationResponse.status === 201) {
        setSuccess(
          "Registration successful! You can now log in. Login session expires automatically in 30 seconds."
        );
        setFormData({ email: "", password: "" });
        setTimeout(() => {
          navigate("/login");
        }, 30000);
      } else {
        setError("Registration failed. Please try again.");
      }
    } catch (err) {
      setError(
        "Registration failed. Please check your network connection and server status."
      );
      console.error("Registration error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#0a1a2e] via-[#102d51] to-[#0c1f36] min-h-screen flex items-center justify-center font-sans">
      <div className="bg-gray-900/70 p-8 rounded-lg shadow-xl w-full max-w-md border border-cyan-700/40">
        <Typography variant="h4" className="text-white font-bold text-center mb-6">
          Register
        </Typography>

        {error && <Alert severity="error" className="mb-4">{error}</Alert>}
        {success && <Alert severity="success" className="mb-4">{success}</Alert>}

        {/* --- Registration Form --- */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Field */}
          <div>
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              variant="outlined"
              className="bg-gray-700 rounded-lg"
              InputProps={{ style: { color: "white" } }}
              InputLabelProps={{ style: { color: "#aaa" } }}
            />
          </div>

          {/* Password Field */}
          <div>
            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              variant="outlined"
              className="bg-gray-700 rounded-lg"
              InputProps={{ style: { color: "white" } }}
              InputLabelProps={{ style: { color: "#aaa" } }}
            />
          </div>

          {/* Submit Button */}
          <div>
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 py-3"
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Register"}
            </Button>
          </div>
        </form>

        <Typography variant="body2" className="text-center text-gray-400 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-cyan-400 hover:text-cyan-300">
            Login here
          </Link>
        </Typography>
      </div>
    </div>
  );
}

export default Register;
