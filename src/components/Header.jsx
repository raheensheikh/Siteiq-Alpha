import React, { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faBell, faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { images } from "../assets/images";

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false); 
  const dropdownRef = useRef(null);
  const notificationRef = useRef(null);
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
    if (isNotificationOpen) setIsNotificationOpen(false);
  };
  const toggleSidebar = () => {
    document.querySelector(".aside").classList.toggle("active");
  };

  const toggleNotification = () => {
    setIsNotificationOpen(!isNotificationOpen);
    if (isDropdownOpen) setIsDropdownOpen(false);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsDropdownOpen(false);
    }
    if (
      notificationRef.current &&
      !notificationRef.current.contains(event.target)
    ) {
      setIsNotificationOpen(false);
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
        <div
          className="header_right"
        >
          {/* Notification */}
          <div className="notification-wrapper" ref={notificationRef}>
            <div
              className="notifyNumber"
              style={{ cursor: "pointer" }}
              onClick={toggleNotification}
            >
              <FontAwesomeIcon icon={faBell} />
            </div>
            {isNotificationOpen && (
              <div className="notification-modal">
                <div className="notification-header">
                  <p>Notification</p>
                </div>
                <div className="notification-list">
                  <div className="notification-item">
                    <h5>Blandit nisi rhoncus etiam mollis</h5>
                    <p>
                      Lorem ultrices ad lectus conubia cubilia magnis faucibus
                      gravida
                    </p>
                    <span>12 May, 2025</span>
                  </div>
                  <div className="notification-item">
                    <h5>Lorem ipsum dolor sit amet consectetur</h5>
                    <p>adipiscing elit aliquet tortor purus</p>
                    <span>24 Feb, 2025</span>
                  </div>
                  <div className="notification-item">
                    <h5>Edit your information in a swipe</h5>
                    <p>
                      Lorem ultrices ad lectus conubia cubilia magnis faucibus
                      gravida
                    </p>
                    <span>04 Jan, 2025</span>
                  </div>
                  <div className="notification-item">
                    <h5>Edit your information in a swipe</h5>
                    <p>
                      Lorem ultrices ad lectus conubia cubilia magnis faucibus
                      gravida
                    </p>
                    <span>04 Jan, 2025</span>
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* User Profile */}
          <div
            className="userProfile"
           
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
                  <img
                    src={images.headerIcon1}
                    alt="My Profile Icon"
                    className="headerIcon"
                  />
                  My Profile
                </a>
                <a
                  href="/settings"
                  style={{
                    padding: "10px 15px",
                    textDecoration: "none",
                    borderBottom: "1px solid #eee",
                  }}
                  className="d_flex"
                >
                  <img
                    src={images.headerIcon2}
                    alt="Change Password Icon"
                    className="headerIcon"
                  />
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
                  <img
                    src={images.headerIcon3}
                    alt="Logout Icon"
                    className="headerIcon"
                  />
                  Logout
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
