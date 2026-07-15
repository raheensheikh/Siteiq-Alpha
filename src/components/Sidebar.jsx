import React, { useEffect, useState, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faXmark } from "@fortawesome/free-solid-svg-icons";
import { images } from "../assets/images";
import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const links = useMemo(() => [
    {
      title: "Home",
      href: "/home",
      icon: images.sidebarIcon1,
      activePaths: ["/home"],
    },
    {
      title: "Project Management",
      href: "/project-management",
      icon: images.sidebarIcon2,
      activePaths: [
        "/project-management",
        "/project-details",
        "/task-details",
        "/create-invoice",
        "/documents",
      ],
    },
    {
      title: "Team Management",
      href: "/team-management",
      icon: images.sidebarIcon3,
      activePaths: ["/team-management", "/employee-details"],
    },
    {
      title: "History Management",
      href: "/history-management",
      icon: images.sidebarIcon4,
      activePaths: [
        "/history-management",
        "/history-details",
        "/history-task-details",
      ],
    },
    {
      title: "Inspection Categories",
      href: "/inspection-categories",
      icon: images.sidebarIcon2,
      activePaths: ["/inspection-categories", "/new-template"],
    },
    {
      title: "Engineer",
      href: "/engineer",
      icon: images.sidebarIcon3,
      activePaths: ["/engineer"],
    },
    {
      title: "Quality Assurance",
      href: "/quality-assurance",
      icon: images.sidebarIcon1,
      activePaths: ["/quality-assurance", "/inspection-report"],
    },
    {
      title: "Account Settings",
      href: "/settings",
      icon: images.sidebarIcon5,
      activePaths: [
        "/settings",
        "/profile",
        "/edit-profile",
        "/delete-account",
      ],
    },
  ], []);

  const toggleDropdown = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  useEffect(() => {
    const currentPageUrl = location.pathname;

    document.querySelectorAll(".nav__links a").forEach((link) => {
      link.classList.remove("active");
      if (currentPageUrl === link.getAttribute("href")) {
        link.classList.add("active");
      }
    });
    links.forEach((item, index) => {
      if (item.sublinks && item.sublinks.some((sub) => sub.href === currentPageUrl)) {
        setOpenIndex(index);
      }
    });
  }, [location.pathname, links]);

  const closeSidebar = () => {
    document.querySelector(".aside").classList.remove("active");
  };

  return (
    <aside className="aside">
      <a href="/home" className="asideLogo">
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
                  <span className="asideText">{item.title}</span>
                </button>
              ) : (
                <a
                  href={item.href}
                  className={`nav-main ${
                    item.activePaths &&
                    item.activePaths.includes(location.pathname)
                      ? "active"
                      : ""
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = item.href;
                  }}
                >
                  <img src={item.icon} alt={item.title} />
                  <span className="asideText">{item.title}</span>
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
      <button
        className="nav-main logoutBtn cta"
        onClick={() => navigate("/logout")}
      >
        <img src={images.sidebarIcon6} alt="Logout" />
        <span className="asideText">Logout</span>
      </button>
      <button className="menuclose" onClick={closeSidebar}>
        <FontAwesomeIcon icon={faXmark} />
      </button>
    </aside>
  );
};

export default Sidebar;
