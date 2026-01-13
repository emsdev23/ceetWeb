import { Link } from "react-router-dom";
import React, { useState, useEffect, useRef } from "react";

const NavItem = ({ item, onClick = () => {}, isMobile = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openSubmenuIndex, setOpenSubmenuIndex] = useState(null);
  const dropdownRef = useRef(null);

  const toggleDropdown = (e) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
    // Close any open submenus when toggling the main menu
    if (!isOpen) {
      setOpenSubmenuIndex(null);
    }
  };

  const toggleSubmenu = (e, index) => {
    e.stopPropagation();
    setOpenSubmenuIndex(openSubmenuIndex === index ? null : index);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setOpenSubmenuIndex(null);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
    setOpenSubmenuIndex(null);
    onClick();
  };

  return (
    <li className="navbar-item" ref={dropdownRef}>
      {/* Main Item */}
      {item.path && !item.subNav ? (
        <Link
          to={item.path}
          className="navbar-link"
          onClick={isMobile ? handleLinkClick : undefined}
        >
          {item.icon}
          <span className="nav-text">{item.title}</span>
        </Link>
      ) : (
        <div
          className="navbar-link"
          onClick={toggleDropdown}
          style={{ cursor: "pointer" }}
        >
          {item.icon}
          <span className="nav-text">{item.title}</span>
          {item.subNav && (
            <span
              className="arrow-icon"
              style={{ transition: "transform 0.3s" }}
            >
              {isOpen ? item.iconOpened : item.iconClosed}
            </span>
          )}
        </div>
      )}

      {/* First Level Dropdown */}
      {item.subNav && (
        <ul className={`dropdown-menu ${isOpen ? "active" : ""}`}>
          {item.subNav.map((subItem, subIndex) => (
            <li
              key={subIndex}
              className={`dropdown-item ${subItem.subNav ? "has-nested" : ""}`}
            >
              {subItem.subNav ? (
                <>
                  <div
                    className="dropdown-link"
                    onClick={(e) => {
                      if (isMobile) {
                        toggleSubmenu(e, subIndex);
                      }
                    }}
                  >
                    {subItem.icon}
                    <span className="subnav-text">{subItem.title}</span>
                    {subItem.subNav && (
                      <span
                        className="arrow-icon"
                        style={{
                          transition: "transform 0.3s",
                          transform:
                            openSubmenuIndex === subIndex
                              ? "rotate(180deg)"
                              : "none",
                        }}
                      >
                        {subItem.iconOpened}
                      </span>
                    )}
                  </div>

                  {/* Second Level Dropdown */}
                  <ul
                    className={`nested-dropdown-menu ${
                      openSubmenuIndex === subIndex ? "active" : ""
                    }`}
                  >
                    {subItem.subNav.map((nestedItem, nestedIndex) => (
                      <li key={nestedIndex} className="nested-dropdown-item">
                        <Link
                          to={nestedItem.path}
                          className="nested-dropdown-link"
                          onClick={handleLinkClick}
                        >
                          {nestedItem.icon}
                          <span className="nested-subnav-text">
                            {nestedItem.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link
                  to={subItem.path}
                  className="dropdown-link"
                  onClick={handleLinkClick}
                >
                  {subItem.icon}
                  <span className="subnav-text">{subItem.title}</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

export default NavItem;
