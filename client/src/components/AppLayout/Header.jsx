"use client"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import "./Header.css"

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { isLoggedIn, user, logout } = useAuth()

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-content">
        {/* Logo */}
        <Link to="/" className="navbar-brand" onClick={handleLinkClick}>
          🎯 Mock Practice
        </Link>

        {/* Hamburger Menu */}
        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        {/* Navigation Links */}
        <ul className={`navbar-nav ${menuOpen ? "open" : ""}`}>
          <li>
            <Link
              to="/practice"
              className={location.pathname === "/practice" ? "active" : ""}
              onClick={handleLinkClick}
            >
              Practice
            </Link>
          </li>
          <li>
            <Link
              to="/leaderboard"
              className={location.pathname === "/leaderboard" ? "active" : ""}
              onClick={handleLinkClick}
            >
              Contest
            </Link>
          </li>
          <li>
            <Link to="/learn" className={location.pathname === "/learn" ? "active" : ""} onClick={handleLinkClick}>
              Learn
            </Link>
          </li>
          <li>
            <Link to="/job" className={location.pathname === "/job" ? "active" : ""} onClick={handleLinkClick}>
              Job
            </Link>
          </li>
          <li className="mobile-buttons">
            {isLoggedIn ? (
              <>
                <span className="user-greeting mobile-btn">Hi, {user?.name}!</span>
                <button className="btn btn-outline mobile-btn" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline mobile-btn" onClick={handleLinkClick}>
                  Login
                </Link>
                <Link to="/signup" className="btn btn-primary mobile-btn" onClick={handleLinkClick}>
                  Signup
                </Link>
              </>
            )}
          </li>
        </ul>

        {/* Desktop Action Buttons */}
        <div className="navbar-actions">
          {isLoggedIn ? (
            <>
              <span className="user-greeting">Welcome, {user?.name}!</span>
              <button className="btn btn-outline" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary">
                Signup
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && <div className="menu-overlay show" onClick={() => setMenuOpen(false)}></div>}
    </nav>
  )
}

export default Header
