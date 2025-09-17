import { useState } from "react";
import Image from "../Elements/Image/Index";
import { NavLink } from "react-router";

import "../../css/Navbar.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const icon_circle =
    "https://raw.githubusercontent.com/Iqbalenter/assets/refs/heads/main/Ellipse%201.png";

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="navbar-container">
      <nav className="navbar navbar-expand-lg navbar-dark bg-black">
        {/* Ganti container-fluid dengan container-xl agar ada jarak */}
        <div className="container-xl align-items-center">
          {/* Logo */}
          <div className="navbar-logo order-1">
            <NavLink className="navbar-logos" to="/">
              IQBAL
            </NavLink>
            <br />
            <span style={{ margin: "0 4px 0 0" }}>
              <Image
                src={icon_circle}
                className="navbar-logo-image"
                width={10}
              />
            </span>
            <NavLink className="navbar-logos" to="/">
              WIJAYA
            </NavLink>
          </div>

          {/* Controls + Hamburger */}
          <div className="d-flex align-items-center ms-auto gap-2 order-2 order-lg-3">
            <button className="btn btn-light" type="button">
              Contact Me
            </button>
            <button
              className={`hamburger ${isMenuOpen ? "active" : ""}`}
              onClick={toggleMenu}
              aria-label="Toggle navigation"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div
            className="navbar-collapse justify-content-center order-3 order-lg-2"
            id="navbarSupportedContent"
          >
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/work">
                  Work
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/projects">
                  Projects
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/contact">
                  Contacts
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${isMenuOpen ? "active" : ""}`}>
        <div className="mobile-nav-content">
          <ul>
            <li>
              <NavLink className="nav-link" to="/" onClick={toggleMenu}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink className="nav-link" to="/work" onClick={toggleMenu}>
                Work
              </NavLink>
            </li>
            <li>
              <NavLink className="nav-link" to="/projects" onClick={toggleMenu}>
                Projects
              </NavLink>
            </li>
            <li>
              <NavLink className="nav-link" to="/contact" onClick={toggleMenu}>
                Contacts
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
