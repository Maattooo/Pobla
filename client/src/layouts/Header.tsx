import React, { useState } from "react";
import { ColorMode } from "../utils/color-mode.ts";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { FaAngleLeft } from "react-icons/fa6";
import { FiMoon, FiSun } from "react-icons/fi";
import { IoMenu } from "react-icons/io5";
import Home from "../pages/home.tsx";
import Dashboard from "../pages/dashboard.tsx";
import About from "../pages/about.tsx";
import Login from "../pages/login.tsx";
import ProtectedRoute from "../components/ProtectedRoute.tsx";
import { useAuth } from "../hooks/useAuth.ts";
import "../styles/header.css";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "nav-link active-link" : "nav-link";

const Header: React.FC = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, logout, user } = useAuth();

  const handleColorModeToggle = () => {
    ColorMode();
    const newTheme = document.documentElement.getAttribute("data-theme") || "light";
    setTheme(newTheme);
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <BrowserRouter>
      <header>
        <h1 id="title">Pobla</h1>

        <nav id="navbar" className={sidebarOpen ? "open" : ""}>
          <ul>
            <li>
              <button id="close-sidebar" onClick={closeSidebar} aria-label="Close sidebar">
                <FaAngleLeft />
              </button>
            </li>

            <li><NavLink to="/" className={navLinkClass} onClick={closeSidebar}>HOME</NavLink></li>
            <li><NavLink to="/Dashboard" className={navLinkClass} onClick={closeSidebar}>DASHBOARD</NavLink></li>
            <li><NavLink to="/About" className={navLinkClass} onClick={closeSidebar}>ABOUT</NavLink></li>

            {/* Login stays right after Contact in normal flow */}
            {!isAuthenticated && (
              <li><NavLink to="/Login" className={navLinkClass} id="loginlink" onClick={closeSidebar}>LOGIN</NavLink></li>
            )}

            {/* Spacer pushes logout to the bottom */}
            {isAuthenticated && <li className="nav-spacer" />}

            {/* Logout is pinned to the bottom when authenticated */}
            {isAuthenticated && (
              <li className="nav-bottom">
                <button
                  className="nav-link"
                  id="logoutbtn"
                  onClick={() => { logout(); closeSidebar(); }}
                >
                  LOGOUT {user ? `(${user.name})` : ""}
                </button>
              </li>
            )}

            <span className="nav-slider" />
          </ul>
        </nav>

        {/* Color mode toggle — styled as a nav-link to blend in */}
        <button id="color-mode-toggle" onClick={handleColorModeToggle} aria-label="Toggle color mode">
          {theme === "light" ? <FiMoon size={20} /> : <FiSun size={20} />}
        </button>

        <button id="open-sidebar" onClick={() => setSidebarOpen(true)} aria-label="Open sidebar">
          <IoMenu size={24} />
        </button>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/About" element={<About />} />
        <Route path="/Login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Header;