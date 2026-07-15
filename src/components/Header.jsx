import React, { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faBell, faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { images } from "../assets/images";

const Header = ({ toggleSidebar }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header>
      <div
        className="header__content"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div className="header_left d_flex">
          <button className="menuSect sideBar" onClick={toggleSidebar}>
            <FontAwesomeIcon icon={faBars} />
          </button>
          <div className="searchField d_flexBetween">
            <input type="search" placeholder="Search anything..." />
            <img src={images.searchIcon} alt="Search" width={20} height={20} />
          </div>
        </div>
        {/* Menu Button */}

        <div
          className="header_right"
          style={{ display: "flex", alignItems: "center", gap: "20px" }}
        >
          {/* Notification */}
          <div className="notifyNumber" style={{ cursor: "pointer" }}>
            <FontAwesomeIcon icon={faBell} />
          </div>
          {/* User Profile */}
          <div
            className="userProfile"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              position: "relative",
              cursor: "pointer",
            }}
            ref={dropdownRef}
            onClick={toggleDropdown}
          >
            <img
              src={images.profile}
              alt="User"
              width={50}
              height={50}
              style={{ borderRadius: "50%", objectFit: "cover" }}
            />
            <span>
              <p className="name" style={{ margin: 0 }}>
                John Doe
              </p>
            </span>
            <FontAwesomeIcon
              icon={faAngleDown}
              className={`dropdown-icon ${isDropdownOpen ? "rotate" : ""}`}
              style={{ cursor: "pointer" }}
            />
            {isDropdownOpen && (
              <div
                className="dropdown-menu"
                style={{
                  position: "absolute",
                  top: "100%",
                  right: 0,
                  background: "#fff",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                  zIndex: 10000,
                  minWidth: "200px",
                  display: "block",
                }}
              >
                <a
                  href="/profile"
                  style={{
                    padding: "10px 15px",
                    textDecoration: "none",
                    borderBottom: "1px solid #eee",
                  }}
                  className="d_flex"
                >
                  <img src={images.headerIcon1} alt="My Profile Icon" className="headerIcon" />
                  My Profile
                </a>
                <a
                  href="/profile"
                  style={{
                    padding: "10px 15px",
                    textDecoration: "none",
                    borderBottom: "1px solid #eee",
                  }}
                  className="d_flex"
                >
                  <img src={images.headerIcon2} alt="Change Password Icon" className="headerIcon" />
                  Change Password
                </a>
                 <a
                  href="/logout"
                  style={{
                    padding: "10px 15px",
                    textDecoration: "none",
                  }}
                  className="d_flex"
                >
                  <img src={images.headerIcon3} alt="Logout Icon" className="headerIcon" />
                  Logout
                </a>
                {/* <button
                  onClick={() => alert("Logged out")}
                  style={{
                    width: "100%",
                    padding: "10px 15px",
                    background: "none",
                    border: "none",
                    textAlign: "left",
                    cursor: "pointer",
                    color: "#333",
                  }}
                >
                  Logout
                </button> */}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
