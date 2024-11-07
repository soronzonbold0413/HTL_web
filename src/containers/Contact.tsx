import { PageContainer, RowContainer } from "../styles/main";
import { BigContainer } from "../styles/HR";
import {
  ContactContainer,
  InfoContainer,
  MapContainer,
  SmallContainer,
  IconContainer,
} from "../styles/Contact";

import Form from "../components/Form";
import { useLanguage } from "../LanguageContext";

function Contact() {
  const { language } = useLanguage();
  const translations = require(`../../translations/${language}.json`);

  return (
    <PageContainer>
      <BigContainer>
        <h1>{translations.contact.title}</h1>
        <ContactContainer>
          <InfoContainer>
            <MapContainer>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1354.4432048399049!2d106.92788376057433!3d47.91572521393285!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d969378f565c2d1%3A0x3baad9ffb2922fd2!2sHTL%20LLC%20(Where%20Ayaluun%20works%20at)!5e1!3m2!1sen!2smn!4v1729406683676!5m2!1sen!2smn"
                title={`Map of HTL LLC`}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </MapContainer>
            <p>{translations.location}</p>
            <RowContainer>
              <SmallContainer>
                <IconContainer>
                  <img src="/images/contact/phone.png" alt="yt" />
                </IconContainer>
                <p>+976 77118880</p>
              </SmallContainer>
              <SmallContainer>
                <IconContainer>
                  <img src="/images/contact/mail.png" alt="yt" />
                </IconContainer>
                <p>contact@htl.mn</p>
              </SmallContainer>
            </RowContainer>
          </InfoContainer>
          <Form />
        </ContactContainer>
      </BigContainer>
    </PageContainer>
  );
}

export default Contact;
