import React from "react";
import { Link } from "react-router-dom";
import { FaExclamationTriangle, FaHome } from "react-icons/fa";

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      {/* Icon */}
      <FaExclamationTriangle className="text-red-500 text-6xl mb-4" />

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold mb-2">
        404 - Page Not Found
      </h1>

      {/* Message */}
      <p className="text-gray-600 mb-6 max-w-md">
        The page you are looking for doesn’t exist or has been moved.
      </p>

      {/* Button */}
      <Link
        to="/"
        className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
      >
        <FaHome />
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
