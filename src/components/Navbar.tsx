import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 text-[15px] ${
    isActive
      ? "font-semibold text-blue-600"
      : "text-gray-800 hover:text-blue-500"
  }`;

const Navbar: React.FC = () => {
  const navigate = useNavigate();

  // Get userId from localStorage initially
  const [userId, setUserId] = useState<string | null>(
    localStorage.getItem("userId")
  );

  // Listen for storage changes across tabs
  useEffect(() => {
    const handleStorageChange = () => {
      const id = localStorage.getItem("userId");
      setUserId(id);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("userId");
    setUserId(null); // immediate update in UI
    navigate("/signin");
  };

  return (
    <nav className="flex items-center gap-2 p-4 border-b border-gray-200">
      <NavLink to="/" className={navLinkClass}>
        Home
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
        {userId ? (
          <Button
            className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded"
            onClick={handleLogout}
          >
            Log Out
          </Button>
        ) : (
          <Button
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded"
            onClick={() => navigate("/signin")}
          >
            Sign In
          </Button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
