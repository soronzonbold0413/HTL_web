import { useState, useEffect, useRef } from "react";

import { useLanguage } from "../LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

import {
  NavBigContainer,
  NavContent,
  NavLogo,
  NavLink,
  StyledNavLink,
  NavLeft,
  NavRight,
  NavList,
  MobileMenuIcon,
  MobileMenuContainer,
  MobileNavLink,
} from "../styles/main";

function Navigation() {
  const [showBackground, setShowBackground] = useState(false);
  const { language } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null); // Ref for the menu

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const handleClickOutside = (event: MouseEvent) => {
    // Close the menu if the click is outside of the menu
    if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
      setMenuOpen(false);
    }
  };

  const handleNavItemClick = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside); // Cleanup
    };
  }, [menuOpen]);

  const translations = require(`../../translations/${language}.json`);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;

      // Change the threshold value based on your preference
      if (scrollTop > 100) {
        setShowBackground(true);
      } else {
        setShowBackground(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <NavBigContainer showBackground={showBackground}>
      <svg width="0" height="0">
        <defs>
          <clipPath id="clipPath" clipPathUnits="objectBoundingBox">
            <path d="M0 0.323C0 0.145 0.0116 0.002 0.0259 0.002H0.974C0.988 0.002 1 0.145 1 0.323C1 0.502 0.988 0.645 0.974 0.645H0.603C0.594 0.645 0.585 0.694 0.578 0.77L0.57 0.87C0.562 0.946 0.554 1 0.545 1H0.456C0.447 1 0.438 0.946 0.43 0.87L0.422 0.77C0.415 0.694 0.406 0.645 0.397 0.645H0.0259C0.0116 0.645 0 0.502 0 0.323Z" />
          </clipPath>
        </defs>
      </svg>
      <NavContent showBackground={showBackground}>
        <NavList>
          <NavLeft>
            <StyledNavLink
              showBackground={showBackground}
              to="/"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {translations.menu.home}
            </StyledNavLink>
            <StyledNavLink
              showBackground={showBackground}
              to="/about"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {translations.menu.about}
            </StyledNavLink>
            <StyledNavLink
              showBackground={showBackground}
              to="/hr"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {translations.menu.hr}
            </StyledNavLink>
          </NavLeft>
          <NavLink to="/">
            <NavLogo
              showBackground={showBackground}
              src="https://i.ibb.co/18qXQKb/color-logo.png"
              alt="HTL logo"
              noMargin
            ></NavLogo>
          </NavLink>
          {/* Mobile menu */}
          <MobileMenuIcon
            showBackground={showBackground}
            onClick={() => setMenuOpen((prev) => !prev)}
            src="/images/more.png"
          />
          <MobileMenuContainer isOpen={menuOpen} ref={menuRef}>
            <MobileNavLink
              showBackground={showBackground}
              to="/"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={handleNavItemClick}
            >
              {translations.menu.home}
            </MobileNavLink>
            <MobileNavLink
              showBackground={showBackground}
              to="/about"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={handleNavItemClick}
            >
              {translations.menu.about}
            </MobileNavLink>
            <MobileNavLink
              showBackground={showBackground}
              to="/hr"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={handleNavItemClick}
            >
              {translations.menu.hr}
            </MobileNavLink>
            <MobileNavLink
              showBackground={showBackground}
              to="/services"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={handleNavItemClick}
            >
              {translations.menu.service}
            </MobileNavLink>
            <MobileNavLink
              showBackground={showBackground}
              to="/products"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={handleNavItemClick}
            >
              {translations.menu.product}
            </MobileNavLink>
            <MobileNavLink
              showBackground={showBackground}
              to="/contact"
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={handleNavItemClick}
            >
              {translations.menu.contact}
            </MobileNavLink>
            <LanguageSwitcher showBackground={showBackground} />
          </MobileMenuContainer>
          <NavRight>
            <StyledNavLink
              showBackground={showBackground}
              to="/services"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {translations.menu.service}
            </StyledNavLink>
            <StyledNavLink
              showBackground={showBackground}
              to="/products"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {translations.menu.product}
            </StyledNavLink>
            <StyledNavLink
              showBackground={showBackground}
              to="/contact"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {translations.menu.contact}
            </StyledNavLink>
            <LanguageSwitcher showBackground={showBackground} />
          </NavRight>
        </NavList>
      </NavContent>
    </NavBigContainer>
  );
}

export default Navigation;
