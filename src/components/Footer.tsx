import {Link} from "react-router-dom";

import { useLanguage } from "../LanguageContext";

import { FooterContainer, FooterSection, NavLogo } from "../styles/main";

function Footer() {
  const { language } = useLanguage();

  const translations = require(`../translations/${language}.json`);

  return (
    <FooterContainer>
      <FooterSection>
        <NavLogo
          showBackground={false}
          noMargin
          src="https://i.ibb.co/18qXQKb/color-logo.png"
          alt="HTL logo"
        />
        <p>
          <pre>{translations.mission}</pre>
        </p>
      </FooterSection>
      <FooterSection>
        <Link to="/hahahtestttt">test</Link>
      </FooterSection>
      <FooterSection>
        <a href="/about">{translations.menu.about}</a>
        <a href="/hr">{translations.menu.hr}</a>
        <a href="/service">{translations.menu.service}</a>
        <a href="/product">{translations.menu.product}</a>
        <a href="/contact">{translations.menu.contact}</a>
      </FooterSection>
    </FooterContainer>
  );
}

export default Footer;
