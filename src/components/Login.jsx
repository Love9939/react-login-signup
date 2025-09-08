import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "./InputField";

// Validation Functions
const validations = {
  username: (value) => {
    if (!value.trim()) return "Username is required";
    if (!/^[a-zA-Z0-9@#$%^&+=._-]+$/.test(value)) {
      return "Username must contain only alphanumeric and special characters (@#$%^&+=._-)";
    }
    if (value.length < 3) return "Username must be at least 3 characters long";
    return "";
  },
  password: (value) => {
    if (!value) return "Password is required";
    if (!/^[a-zA-Z0-9@#$%^&+=._-]+$/.test(value)) {
      return "Password must contain only alphanumeric and special characters (@#$%^&+=._-)";
    }
    if (value.length < 6) return "Password must be at least 6 characters";
    return "";
  },
};

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const usernameError = validations.username(formData.username);
    if (usernameError) newErrors.username = usernameError;
    const passwordError = validations.password(formData.password);
    if (passwordError) newErrors.password = passwordError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert("Login successful!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-teal-700 text-white py-6 px-8 text-center">
          <h1 className="text-3xl font-light tracking-wide">Login</h1>
          <p className="text-teal-100 mt-2 text-sm">Sign in to continue</p>
        </div>

        {/* Form */}
        <div className="px-8 py-12">
          <form onSubmit={handleSubmit}>
            <div className="space-y-8">
              <InputField
                type="text"
                name="username"
                placeholder="USERNAME"
                value={formData.username}
                onChange={handleChange}
                error={errors.username}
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
            </div>

            <div className="mt-12 text-center">
              <button
                type="submit"
                className="bg-teal-700 hover:bg-teal-800 text-white font-medium py-3 px-8 rounded-md transition duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 text-sm uppercase tracking-wide"
              >
                LOGIN
              </button>
            </div>
          </form>

          <p className="mt-8 text-center text-gray-600 text-sm">
            Don't have Account?{" "}
            <button
              onClick={() => navigate("/signup")}
              className="text-gray-800 font-medium underline hover:text-teal-700 transition duration-200"
            >
              SignUp
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
