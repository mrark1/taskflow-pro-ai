import "./Navbar.css";

import { useState } from "react";
import { FiBell, FiSearch } from "react-icons/fi";

import ThemeToggle from "../ThemeToggle/ThemeToggle";
import NotificationDropdown from "../NotificationDropdown/NotificationDropdown";
import ProfileDropdown from "../ProfileDropdown/ProfileDropdown";

const Navbar = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="navbar">

      {/* Left Section */}

      <div className="navbar-left">

        <h2 className="logo">
          TaskFlow Pro
        </h2>

      </div>

      {/* Center Section */}

      <div className="navbar-center">

        <div className="search-box">

          <FiSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search tasks..."
          />

        </div>

      </div>

      {/* Right Section */}

      <div className="navbar-right">

        {/* Theme Toggle */}

        <ThemeToggle />

        {/* Notifications */}

        <div className="nav-item">

          <button
            className="icon-btn"
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
          >
            <FiBell />
          </button>

          {showNotifications && (
  <NotificationDropdown
    onClose={() => setShowNotifications(false)}
  />
)}

        </div>

        {/* Profile */}

        <div className="nav-item">

          <div
    className="profile-avatar"
    onClick={() =>
        setShowProfile(!showProfile)
    }
>
    AR
</div>

{
showProfile && (

<ProfileDropdown
    onClose={() =>
        setShowProfile(false)
    }
/>

)

}

        </div>

      </div>

    </header>
  );
};

export default Navbar;