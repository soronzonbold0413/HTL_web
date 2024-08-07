import { RefObject, useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

import { useLanguage } from "../LanguageContext";
// import LanguageSwitcher from "./LanguageSwitcher";

import {
  NavBigContainer,
  NavBackground,
  NavContent,
  NavLogo,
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
        <NavList showBackground={showBackground}>
          <NavLeft>
            <NavLink to="/">{translations.menu.home}</NavLink>
            <NavLink to="/about">{translations.menu.about}</NavLink>
            <NavLink to="/hr">{translations.menu.hr}</NavLink>
          </NavLeft>
          <NavLogo
            showBackground={showBackground}
            src="https://i.ibb.co/18qXQKb/color-logo.png"
            alt="HTL logo"
          ></NavLogo>
          <NavRight>
            <NavLink to="/">{translations.menu.service}</NavLink>
            <NavLink to="/about">{translations.menu.product}</NavLink>
            <NavLink to="/hr">{translations.menu.contact}</NavLink>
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
