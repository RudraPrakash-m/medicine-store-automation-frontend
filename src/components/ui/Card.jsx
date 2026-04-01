import React from "react";

const Card = ({
  title,
  children,
  footer,
  className = "",
  hover = false,
}) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-md p-4 transition
        ${hover ? "hover:shadow-lg" : ""}
        ${className}`}
    >
      {/* 🔹 Title */}
      {title && (
        <h2 className="text-lg font-semibold mb-3 border-b pb-2">
          {title}
        </h2>
      )}

      {/* 🔹 Content */}
      <div>{children}</div>

      {/* 🔹 Footer */}
      {footer && (
        <div className="mt-4 pt-3 border-t text-sm text-gray-500">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;