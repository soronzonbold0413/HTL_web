import { RefObject, useState, useEffect } from "react";

import { useLanguage } from "../LanguageContext";
// import LanguageSwitcher from "./LanguageSwitcher";

import {
  NavBigContainer,
  NavBackground,
  NavContent,
  NavLogo,
  StyledNavLink,
  NavLeft,
  NavRight,
  NavList,
} from "../styles/main";

type Props = {
  ref?: RefObject<HTMLDivElement>;
  isFixed?: boolean;
};

function Navigation({ ref, isFixed }: Props) {
  const [showBackground, setShowBackground] = useState(true);
  const { language } = useLanguage();

  const translations = require(`../translations/${language}.json`);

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
      <NavBackground src="https://i.ibb.co/7Y0zVtQ/navigation-background.png" />
      <NavContent showBackground={showBackground}>
        <NavList>
          <NavLeft>
            <StyledNavLink showBackground={showBackground} to="/" className={({ isActive }) => (isActive ? 'active' : '')}>{translations.menu.home}</StyledNavLink>
            <StyledNavLink showBackground={showBackground} to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>{translations.menu.about}</StyledNavLink>
            <StyledNavLink showBackground={showBackground} to="/hr" className={({ isActive }) => (isActive ? 'active' : '')}>{translations.menu.hr}</StyledNavLink>
          </NavLeft>
          <NavLogo
            showBackground={showBackground}
            src="https://i.ibb.co/18qXQKb/color-logo.png"
            alt="HTL logo"
          ></NavLogo>
          <NavRight>
            <StyledNavLink showBackground={showBackground} to="/service" className={({ isActive }) => (isActive ? 'active' : '')}>{translations.menu.service}</StyledNavLink>
            <StyledNavLink showBackground={showBackground} to="/product" className={({ isActive }) => (isActive ? 'active' : '')}>{translations.menu.product}</StyledNavLink>
            <StyledNavLink showBackground={showBackground} to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>{translations.menu.contact}</StyledNavLink>
          </NavRight>
        </NavList>
      </NavContent>
    </NavBigContainer>
    // <NavBigContainer showBackground={showBackground}>
    //     <NavLogoContainer showBackground={showBackground}>

    //     </NavLogoContainer>
    //   {/* <NavLink to="/">
    //     <NavLogo
    //       showBackground={showBackground}
    //       src="https://i.ibb.co/18qXQKb/color-logo.png"
    //       alt="HTL logo"
    //     ></NavLogo>
    //   </NavLink> */}
    //   {/* <NavList> */}
    //     {/* <NavLink to="/">{translations.menu.about}</NavLink>
    //     <NavLink to="/">{translations.menu.operation}</NavLink>
    //     <NavLink to="/">{translations.menu.hr}</NavLink>
    //     <NavLink to="/">{translations.menu.blog}</NavLink>
    //     <NavLink to="/">{translations.menu.contact}</NavLink> */}
    //   {/* </NavList> */}
    //   {/* <LanguageSwitcher /> */}
    // </NavBigContainer>
  );
}

export default Navigation;
