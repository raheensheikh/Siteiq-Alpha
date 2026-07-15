import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { images } from "../assets/images";
import { useLocation } from "react-router-dom";

const Sidebar = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const location = useLocation();

  const toggleDropdown = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleLogout = () => {
    alert("Logged out (dummy function)");
  };

  const links = [
    {
      title: "Home",
      href: "/home",
      icon: images.sidebarIcon1,
    },  
    { title: "Project Management", href: "/project-management", icon: images.sidebarIcon2 },
    {
      title: "Team Management",
      href: "/team-management",
      icon: images.sidebarIcon3,
    },
    {
      title: "History Management",
      href: "/history-management",
      icon: images.sidebarIcon4,
    },
    {
      title: "Settings",
      href: "/settings",
      icon: images.sidebarIcon5,
    },
   
  ];

  return (
    <aside className="aside">
      <a href="/" className="asideLogo">
        <img src={images.logo} alt="Logo" />
      </a>

      <nav>
        <ul className="nav__links">
          {links.map((item, index) => (
            <li key={index} className="nav-item">
              {item.sublinks?.length > 0 ? (
                <div className="nav-link" onClick={() => toggleDropdown(index)}>
                  <div className="nav-main">
                    <img
                      src={item.icon}
                      alt={item.title}
                      width={20}
                      height={20}
                    />
                    <p className="asideText">{item.title}</p>
                    <FontAwesomeIcon
                      icon={faAngleDown}
                      className={`dropdown-icon ${
                        openIndex === index ? "rotate" : ""
                      }`}
                    />
                  </div>
                </div>
              ) : item.isButton ? (
                <button
                  onClick={item.onClick}
                  className="nav-main"
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  <img src={item.icon} alt={item.title} />
                  <span>{item.title}</span>
                </button>
              ) : (
                <a
                  href={item.href}
                  className={`nav-main ${location.pathname === item.href ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = item.href;
                  }}
                >
                  <img src={item.icon} alt={item.title} />
                  <span>{item.title}</span>
                </a>
              )}

              {item.sublinks?.length > 0 && openIndex === index && (
                <ul className="dropdown">
                  {item.sublinks.map((sub, subIndex) => (
                    <li key={subIndex}>
                      <a href={sub.href} className="dropdown-item">
                        {sub.title}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <button className="nav-main logoutBtn cta" onClick={handleLogout}>
        <img src={images.sidebarIcon6} alt="Logout" />
        <span>Logout</span>
      </button>

      <button
        className="menuclose"
        onClick={() =>
          document.querySelector(".aside")?.classList.remove("active")
        }
      >
        ×
      </button>
    </aside>
  );
};

export default Sidebar;
