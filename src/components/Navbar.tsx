import React from "react";
import { NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 text-[15px] ${
    isActive
      ? "font-semibold text-blue-600"
      : "text-gray-800 hover:text-blue-500"
  }`;

const Navbar: React.FC = () => {
  return (
    <nav className="flex items-center gap-2 p-4 border-b border-gray-200">
      <NavLink to="/" className={navLinkClass}>
        Home
      </NavLink>
      <NavLink to="/about" className={navLinkClass}>
        About
      </NavLink>
      <NavLink to="/services" className={navLinkClass}>
        Services
      </NavLink>
      <NavLink to="/bookings" className={navLinkClass}>
        Bookings
      </NavLink>
      <NavLink to="/profile" className={navLinkClass}>
        Profile
      </NavLink>
      <NavLink to="/myBooking" className={navLinkClass}>
        My Booking
      </NavLink>

      <div className="ml-auto flex gap-2">
        <NavLink to="/signin" className={navLinkClass}>
          Sign In
        </NavLink>
        <NavLink to="/signup" className={navLinkClass}>
          Sign Up
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
