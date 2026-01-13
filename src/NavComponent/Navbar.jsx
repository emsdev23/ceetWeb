import React, { useState } from "react";

import { SidebarData } from "./SidebarData";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";
import NavItem from "./NavItem";
import CeetLogo from "../assets/images/CeetLogo.png"; // Make sure to include the extension

const Navbar = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <>
      {/* Desktop & Mobile Navbar */}
      <nav className="navbar">
        <img
          src={CeetLogo}
          style={{ width: "160px", height: "70px", marginLeft: "-20px" }}
        />
        <ul className="navbar-menu">
          {SidebarData.map((item, index) => (
            <NavItem
              key={index}
              item={item}
              onClick={closeSidebar}
              isMobile={false} // This is for desktop navigation
            />
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <div className="mobile-menu-icon" onClick={() => setSidebarOpen(true)}>
          <FaBars />
        </div>
      </nav>

      {/* Overlay to Close Sidebar */}
      {isSidebarOpen && <div className="overlay" onClick={closeSidebar}></div>}

      {/* Mobile Sidebar */}
      <motion.div
        className={`sidebar ${isSidebarOpen ? "active" : ""}`}
        initial={{ x: "-100%" }}
        animate={{ x: isSidebarOpen ? "0%" : "-100%" }}
        transition={{ type: "tween", duration: 0.3 }}
      >
        <div className="sidebar-header">
          <FaTimes className="close-icon" onClick={closeSidebar} />
        </div>
        <ul className="sidebar-menu">
          {SidebarData.map((item, index) => (
            <NavItem
              key={index}
              item={item}
              onClick={closeSidebar}
              isMobile={true} // This is for mobile sidebar navigation
            />
          ))}
        </ul>
      </motion.div>
    </>
  );
};

export default Navbar;
