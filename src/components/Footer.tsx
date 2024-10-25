import { Link } from "react-router-dom";

import { useLanguage } from "../LanguageContext";

import {
  FooterContainer,
  FooterSection,
  NavLogo,
  RowContainer,
} from "../styles/main";
import { SmallContainer, IconContainer } from "../styles/Contact";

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
        <p id="location">
          <pre>{translations.location}</pre>
        </p>
        <RowContainer>
          <FooterSection>
            <SmallContainer isFooter>
              <IconContainer isFooter>
                <img src="/images/contact/phone.png" alt="yt" />
              </IconContainer>
              <p>+976 77118880</p>
            </SmallContainer>
            <SmallContainer>
              <IconContainer isFooter>
                <img src="/images/contact/mail.png" alt="yt" />
              </IconContainer>
              <p>contact@htl.mn</p>
            </SmallContainer>
          </FooterSection>
          <RowContainer>
            <Link to="https://www.facebook.com/HiTechLabLLC" target="blank">
              <img src="/images/logos/facebook.png" alt="fb" />
            </Link>
            <Link to="https://www.instagram.com" target="blank">
              <img src="/images/logos/instagram.png" alt="ig" />
            </Link>
            <Link to="https://www.youtube.com/@HTLLLC" target="blank">
              <img src="/images/logos/youtube.png" alt="yt" />
            </Link>
          </RowContainer>
        </RowContainer>
      </FooterSection>
      <FooterSection>
        <Link to="/about">{translations.menu.about}</Link>
        <Link to="/hr">{translations.menu.hr}</Link>
        <Link to="/service">{translations.menu.service}</Link>
        <Link to="/product">{translations.menu.product}</Link>
        <Link to="/contact">{translations.menu.contact}</Link>
      </FooterSection>
    </FooterContainer>
  );
}

export default Footer;
