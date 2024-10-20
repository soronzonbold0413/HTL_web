import { PageContainer } from "../styles/main";
import { BigContainer } from "../styles/HR";
import { ContactContainer } from "../styles/Contact";

import { useLanguage } from "../LanguageContext";

function Contact() {
  const { language } = useLanguage();
  const translations = require(`../translations/${language}.json`);

  return (
    <PageContainer>
      <BigContainer>
        <h1>{translations.contact.title}</h1>
        <ContactContainer></ContactContainer>
      </BigContainer>
    </PageContainer>
  );
}

export default Contact;
