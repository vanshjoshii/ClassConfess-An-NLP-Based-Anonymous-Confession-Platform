import { useState } from "react";
import { toast } from "react-toastify";
import { useLogin } from "../../hooks/auth/useLogin";

export default function Login() {
  const userLogin = useLogin();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.password.trim()) newErrors.password = "Password is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    if (errors?.form) setErrors({ ...errors, form: "" });
    e.preventDefault();

    if (validate()) {
      userLogin.mutate(form, {
        onError: (error) => {
          toast.error(
            error?.response?.data?.message || "Login failed. Please try again.",
            { position: "top-right" }
          );
          setErrors({
            ...errors,
            form:
              error?.response?.data?.message ||
              "Login failed. Please try again.",
          });
        },
      });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-fuchsia-600 via-purple-600 to-indigo-600 p-6">
      <div className="w-full max-w-md bg-black/40 backdrop-blur-2xl border border-white/30 shadow-2xl rounded-3xl p-10 animate-fadeIn">
        {/* Title */}
        <h2 className="text-4xl font-extrabold text-center text-white drop-shadow-lg">
          Welcome Back 👋
        </h2>
        <p className="text-white text-center mb-8">
          Sign in to share your confessions
        </p>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-white"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={form.email}
              onChange={handleChange}
              className="mt-2 w-full px-4 py-3 border border-white/30 bg-white/10 text-white rounded-2xl placeholder-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none backdrop-blur-sm transition"
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="text-pink-300 text-sm mt-1 drop-shadow-sm">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-white"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={form.password}
              onChange={handleChange}
              className="mt-2 w-full px-4 py-3 border border-white/30 bg-white/10 text-white rounded-2xl placeholder-gray-300 focus:ring-2 focus:ring-pink-400 focus:outline-none backdrop-blur-sm transition"
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-pink-300 text-sm mt-1 drop-shadow-sm">{errors.password}</p>
            )}
          </div>

          {/* Form error */}
          {errors?.form && (
            <p className="text-pink-300 text-sm mt-1 drop-shadow-sm">{errors?.form}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={userLogin.isLoading}
            className="w-full py-3 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 text-white font-semibold rounded-2xl shadow-xl hover:scale-[1.02] hover:shadow-pink-500/50 transition-transform duration-300 disabled:opacity-50"
          >
            {userLogin.isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-8 text-white text-sm text-center">
          Don’t have an account?{" "}
          <a
            href="/signup"
            className="text-pink-300 font-semibold hover:underline"
          >
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}
