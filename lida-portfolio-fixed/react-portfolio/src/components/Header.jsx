import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import profile from "../data/profile";

function Header() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) => (isActive ? "active" : "");

  return (
    <header
      id="header"
      className={`header dark-background d-flex flex-column ${open ? "header-show" : ""}`}
    >
      <i
        className={`header-toggle d-xl-none bi ${open ? "bi-x" : "bi-list"}`}
        onClick={() => setOpen(!open)}
      ></i>

      <div className="profile-img">
        <img
          src="/assets/img/my_id.jpg"
          alt=""
          className="img-fluid rounded-circle"
        />
      </div>

      <Link
        to="/"
        className="logo d-flex align-items-center justify-content-center"
      >
        <h1 className="sitename">{profile.name}</h1>
      </Link>

      <div className="social-links text-center">
        <a href={profile.social.facebook} className="facebook">
          <i className="bi bi-facebook"></i>
        </a>
        <a href={profile.social.instagram} className="instagram">
          <i className="bi bi-instagram"></i>
        </a>
        <a href={profile.social.linkedin} className="linkedin">
          <i className="bi bi-linkedin"></i>
        </a>
        <a href={profile.social.github} className="google-plus">
          <i className="bi bi-github"></i>
        </a>
      </div>

      <nav id="navmenu" className="navmenu">
        <ul>
          <li>
            <NavLink
              to="/"
              className={linkClass}
              end
              onClick={() => setOpen(false)}
            >
              <i className="bi bi-house navicon"></i>Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              <i className="bi bi-person navicon"></i> About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/resume"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              <i className="bi bi-file-earmark-text navicon"></i> Resume
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              <i className="bi bi-envelope navicon"></i> Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
