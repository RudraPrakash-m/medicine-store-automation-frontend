import React from "react";

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  loading = false,
  className = "",
}) => {
  // 🎨 Variant styles
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-gray-600 hover:bg-gray-700 text-white",
    danger: "bg-red-500 hover:bg-red-600 text-white",
    success: "bg-green-500 hover:bg-green-600 text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={`px-4 py-2 rounded transition flex items-center justify-center gap-2
        ${variants[variant]} 
        ${loading ? "opacity-50 cursor-not-allowed" : ""}
        ${className}`}
    >
      {loading ? "Loading..." : children}
    </button>
  );
};

export default Button;