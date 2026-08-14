import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    const trimmedName = formData.fullName.trim();
    if (!trimmedName) {
      newErrors.fullName = "Full name is required.";
    } else if (trimmedName.length < 3) {
      newErrors.fullName = "Name must be at least 3 characters long.";
    } else if (trimmedName.length > 20) {
      newErrors.fullName = "Name cannot exceed 20 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters long.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Signup data:", formData);
      navigate("/login");
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#F9F8F6]">
      <Navbar />

      <main className="mx-auto w-full max-w-md px-6 py-12 text-center my-auto">
        <h1 className="font-serif text-2xl font-bold tracking-tight text-gray-900 uppercase">
          MAISON
        </h1>
        <h2 className="mt-4 text-base font-bold text-gray-900">Join Maison</h2>
        <p className="mt-1 text-xs text-gray-500">Create your account and begin your journey</p>

        <form onSubmit={handleSubmit} noValidate className="mt-8 text-left flex flex-col gap-4">
          {/* Full Name */}
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className={`w-full rounded-lg border bg-[#FAF9F7] px-3.5 py-2.5 text-xs text-gray-900 outline-none transition-all ${
                errors.fullName ? "border-red-500" : "border-[#E6E1D8] focus:border-black focus:bg-white"
              }`}
            />
            {errors.fullName && <p className="mt-1 text-[11px] text-red-500">{errors.fullName}</p>}
          </div>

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
            <label className="mb-1 block text-xs font-medium text-gray-700">Password</label>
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

          {/* Confirm Password */}
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`w-full rounded-lg border bg-[#FAF9F7] px-3.5 py-2.5 text-xs text-gray-900 outline-none transition-all ${
                errors.confirmPassword ? "border-red-500" : "border-[#E6E1D8] focus:border-black focus:bg-white"
              }`}
            />
            {errors.confirmPassword && <p className="mt-1 text-[11px] text-red-500">{errors.confirmPassword}</p>}
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-lg bg-black py-3 text-xs font-semibold text-white transition hover:bg-gray-800 active:scale-[0.99]"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-xs text-gray-500">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-black underline">
            Sign In
          </Link>
        </p>
      </main>

      <Footer />
    </div>
  );
}

export default Signup;