import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "./InputField";

// Validation Functions
const validations = {
  name: (value) => {
    if (!value.trim()) return "Name is required";
    if (!/^[A-Za-z\s]+$/.test(value)) return "Only alphabets are allowed";
    return "";
  },
  username: (value) => {
    if (!value.trim()) return "Username is required";
    if (!/^[a-zA-Z0-9@#$%^&+=._-]+$/.test(value)) {
      return "Username must contain only alphanumeric and special characters (@#$%^&+=._-)";
    }
    if (value.length < 3) return "Username must be at least 3 characters long";
    return "";
  },
  email: (value) => {
    if (!value.trim()) return "Email is required";
    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(value)) {
      return "Email must be a valid Gmail address (@gmail.com)";
    }
    return "";
  },
  phone: (value) => {
    if (!value.trim()) return "Phone number is required";
    if (!/^\+\d{1,3}\d{7,14}$/.test(value)) {
      return "Phone must include country code (+XX) followed by phone number (e.g., +911234567890)";
    }
    return "";
  },
  password: (value, username) => {
    if (!value) return "Password is required";
    if (!/^[a-zA-Z0-9@#$%^&+=._-]+$/.test(value)) {
      return "Password must contain only alphanumeric and special characters (@#$%^&+=._-)";
    }
    if (value === username) return "Password cannot be same as username";
    if (value.length < 6) return "Password must be at least 6 characters";
    return "";
  },
  confirmPassword: (value, password) => {
    if (!value) return "Please confirm your password";
    if (value !== password) return "Passwords do not match";
    return "";
  },
};

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    newErrors.name = validations.name(formData.name);
    newErrors.username = validations.username(formData.username);
    newErrors.email = validations.email(formData.email);
    newErrors.phone = validations.phone(formData.phone);
    newErrors.password = validations.password(
      formData.password,
      formData.username
    );
    newErrors.confirmPassword = validations.confirmPassword(
      formData.confirmPassword,
      formData.password
    );

    Object.keys(newErrors).forEach((key) => {
      if (!newErrors[key]) delete newErrors[key];
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert("Account created successfully!");
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl overflow-hidden">
        {/* Header */}
        <div className="bg-teal-700 text-white py-6 px-8 text-center">
          <h1 className="text-2xl font-light tracking-wide">
            Create new Account
          </h1>
        </div>

        {/* Form */}
        <div className="px-8 py-12">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              <InputField
                type="text"
                name="name"
                placeholder="NAME"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
              />

              <InputField
                type="text"
                name="username"
                placeholder="USERNAME"
                value={formData.username}
                onChange={handleChange}
                error={errors.username}
              />

              <InputField
                type="email"
                name="email"
                placeholder="EMAIL"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />

              <InputField
                type="tel"
                name="phone"
                placeholder="PHONE NO."
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />

              <InputField
                type="password"
                name="password"
                placeholder="NEW PASSWORD"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                showPasswordToggle={true}
                onTogglePassword={() => setShowPassword(!showPassword)}
                showPassword={showPassword}
              />

              <InputField
                type="password"
                name="confirmPassword"
                placeholder="CONFIRM NEW PASSWORD"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                showPasswordToggle={true}
                onTogglePassword={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                showPassword={showConfirmPassword}
              />
            </div>

            <div className="mt-12 flex justify-end">
              <button
                type="submit"
                className="bg-teal-700 hover:bg-teal-800 text-white font-medium py-3 px-8 rounded-md transition duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 text-sm uppercase tracking-wide"
              >
                SIGN UP
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
