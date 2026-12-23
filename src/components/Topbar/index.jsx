import { useState } from "react";
import { NavLink } from "react-router-dom";
import ToggleButton from "../ToggleButton";
import { useTheme } from "../../context/Theme/useThemeContext";
import "./index.scss";

const navigation = [
  { id: "home", label: "Home", path: "/", end: true },
  { id: "design-system", label: "Design System", path: "/design-system" },
];

const Topbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDarkTheme } = useTheme();

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`topbar__wrap topbar__wrap--${isDarkTheme ? "dark" : "light"}`}
    >
      <div className="container container__topbar">
        <NavLink
          to="/"
          className="topbar__brand"
          aria-label="Manohar N, home"
          onClick={closeMenu}
        >
          <span className="topbar__brand-mark" aria-hidden="true">
            MN
          </span>
          <span className="topbar__brand-copy">
            <span className="topbar__brand-name">Manohar N</span>
            <span className="topbar__brand-role">Frontend Developer</span>
          </span>
        </NavLink>

        <div
          className={`topbar__right ${isMenuOpen ? "topbar__right--open" : ""}`}
          id="topbar-navigation"
        >
          <nav className="topbar__navigation" aria-label="Main navigation">
            {navigation.map(({ id, label, path, end }) => (
              <NavLink
                key={id}
                to={path}
                end={end}
                className={({ isActive }) =>
                  `topbar__nav${isActive ? " topbar__nav--active" : ""}`
                }
                onClick={closeMenu}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="topbar__actions">
            <a
              className="topbar__contact"
              href="mailto:manoharmanu725@gmail.com"
              onClick={closeMenu}
            >
              Let&apos;s talk <span aria-hidden="true">↗</span>
            </a>
            <ToggleButton />
          </div>
        </div>

        <button
          className={`topbar__hamburger ${
            isMenuOpen ? "topbar__hamburger--open" : ""
          }`}
          type="button"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="topbar-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="topbar__hamburger-line" />
          <span className="topbar__hamburger-line" />
          <span className="topbar__hamburger-line" />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
