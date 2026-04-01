import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaClinicMedical,
  FaBars,
  FaTimes,
  FaPills,
  FaUsers,
  FaChartLine,
  FaCashRegister,
} from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Dashboard", path: "/", icon: <FaChartLine /> },
    { name: "Medicines", path: "/medicines", icon: <FaPills /> },
    { name: "Vendors", path: "/vendors", icon: <FaUsers /> },
    { name: "Sales", path: "/sales", icon: <FaCashRegister /> },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-blue-600 text-white shadow-md">
      <div className="flex items-center justify-between px-4 py-3 md:px-8 max-w-7xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg md:text-xl font-semibold tracking-wide"
        >
          <FaClinicMedical className="text-white text-xl" />
          <span className="hidden sm:block">ASA PharmaCare</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;

            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200
                  ${
                    isActive
                      ? "bg-white text-blue-600 shadow-sm"
                      : "hover:bg-blue-500 hover:text-white"
                  }`}
              >
                {link.icon}
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-blue-700 px-4 pb-4 space-y-2">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;

            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition
                  ${isActive ? "bg-white text-blue-600" : "hover:bg-blue-600"}`}
              >
                {link.icon}
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
