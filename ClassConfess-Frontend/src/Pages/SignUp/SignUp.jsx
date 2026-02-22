import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { signupUser } from "../../api/auth.api";

export default function SignUp() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    gender: "",
    username: "",
    password: "",
  });
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.gender) newErrors.gender = "Please select your gender";
    if (!form.username.trim()) newErrors.username = "Username is required";
    if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validate()) {
      try {
        await signupUser(form);

        toast.success("Signup successful! 🎉", {
          position: "top-right",
          autoClose: 1500,
        });
        navigate("/home");
      } catch (err) {
        toast.error(err.response?.data?.message || "Signup failed ❌", {
          position: "top-right",
          autoClose: 2000,
        });
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 via-fuchsia-800 to-indigo-900">
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-xl w-full max-w-md border border-white/20">
        <h2 className="text-3xl font-extrabold text-center text-white">
          Create Account
        </h2>
        <p className="text-gray-300 text-center mb-6">
          Join <span className="text-fuchsia-400 font-semibold">ClassConfess</span> today
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Name */}
          <div>
            <label className="block text-gray-200">Full Name</label>
            <input
              type="text"
              id="name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 text-white placeholder-gray-400"
              placeholder="Enter your full name"
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-200">Email</label>
            <input
              type="email"
              id="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 text-white placeholder-gray-400"
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label className="block text-gray-200 font-medium">Gender</label>
            <select
              id="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full px-4 py-2
                bg-gray-800/70 border border-white/30
                rounded-lg
                focus:outline-none focus:ring-2 focus:ring-fuchsia-500
                text-white placeholder-gray-400"
              >
              <option value="" className="bg-gray-900 text-gray-300">
                Select Gender
              </option>
              <option className="bg-gray-900 text-white">Male</option>
              <option className="bg-gray-900 text-white">Female</option>
              <option className="bg-gray-900 text-white">Other</option>
            </select>
            {errors.gender && (
              <p className="text-red-400 text-sm mt-1">{errors.gender}</p>
            )}
          </div>


          {/* Username */}
          <div>
            <label className="block text-gray-200">Username</label>
            <input
              type="text"
              id="username"
              value={form.username}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 text-white placeholder-gray-400"
              placeholder="Pick a username"
            />
            {errors.username && (
              <p className="text-red-400 text-sm mt-1">{errors.username}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-200">Password</label>
            <input
              type="password"
              id="password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 text-white placeholder-gray-400"
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-red-400 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 hover:opacity-90 text-white py-2 rounded-lg font-semibold shadow-md transition"
          >
            Sign Up
          </button>
          {message && <p className="mt-4 text-center text-red-400">{message}</p>}
        </form>

        <p className="mt-6 text-gray-300 text-sm text-center">
          Already have an account?{" "}
          <a href="/login" className="text-fuchsia-400 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
