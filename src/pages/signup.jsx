import { useState } from "react";
import { Mail, Lock, User, Users } from "lucide-react";
import Input from "../components/input";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    if (!name || !email || !password || !role || role === "Select role") {
      setError("All fields are required");
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Invalid email format");
    } else if (password.length < 6) {
      setError("Password must be at least 6 characters");
    } else {
      setError("");
      alert("Signup successful 🎉");
      // Navigate based on role
      if (role === "Student") {
        navigate("/student-dashboard");
      } else if (role === "Teacher") {
        navigate("/teacher-dashboard");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-600 to-purple-500">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-6 text-teal-700">Sign up</h1>

        <form onSubmit={handleSignup} className="space-y-4">
          <Input
            icon={<User />}
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            icon={<Mail />}
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            icon={<Lock />}
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="flex items-center gap-3 border rounded-lg px-3 py-2">
            <Users className="text-teal-400" />
            <select
              className="w-full outline-none"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option>Select role</option>
              <option>Student</option>
              <option>Teacher</option>
            </select>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full mt-6 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-xl font-semibold transition"
          >
            Sign up
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600 hover:underline">
            LogIn
          </Link>
        </p>
      </div>
    </div>
  );
}
