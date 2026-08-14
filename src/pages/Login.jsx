import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Login data:", formData);
      navigate("/"); // تحويل للصفحة الرئيسية بعد الدخول
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#F9F8F6]">
      <Navbar />

      <main className="mx-auto w-full max-w-md px-6 py-12 text-center my-auto">
        <h1 className="font-serif text-2xl font-bold tracking-tight text-gray-900 uppercase">
          MAISON
        </h1>
        <h2 className="mt-4 text-base font-bold text-gray-900">Welcome Back</h2>
        <p className="mt-1 text-xs text-gray-500">Sign in to access your account</p>

        <form onSubmit={handleSubmit} noValidate className="mt-8 text-left flex flex-col gap-4">
          {/* Email */}
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full rounded-lg border bg-[#FAF9F7] px-3.5 py-2.5 text-xs text-gray-900 outline-none transition-all ${
                errors.email ? "border-red-500" : "border-[#E6E1D8] focus:border-black focus:bg-white"
              }`}
            />
            {errors.email && <p className="mt-1 text-[11px] text-red-500">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-medium text-gray-700">Password</label>
              <a href="#" className="text-[11px] text-gray-500 hover:text-black transition">Forgot password?</a>
            </div>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full rounded-lg border bg-[#FAF9F7] px-3.5 py-2.5 text-xs text-gray-900 outline-none transition-all ${
                errors.password ? "border-red-500" : "border-[#E6E1D8] focus:border-black focus:bg-white"
              }`}
            />
            {errors.password && <p className="mt-1 text-[11px] text-red-500">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-lg bg-black py-3 text-xs font-semibold text-white transition hover:bg-gray-800 active:scale-[0.99]"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-xs text-gray-500">
          New to Maison?{" "}
          <Link to="/signup" className="font-semibold text-black underline">
            Create Account
          </Link>
        </p>
      </main>

      <Footer />
    </div>
  );
}

export default Login;