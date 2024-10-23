import { useState, useEffect } from "react";
import { PageContainer } from "../styles/main";
import { BigContainer } from "../styles/HR";
import {
  ContactContainer,
  InfoContainer,
  MapContainer,
  SmallContainer,
  IconContainer,
  MessageContainer,
  Input,
  SelectWrapper,
  StyledSelect,
  OptionsList,
  HiddenSelect,
  TextArea,
  JobInputContainer,
} from "../styles/Contact";

import { useLanguage } from "../LanguageContext";

function Contact() {
  const { language } = useLanguage();
  const translations = require(`../translations/${language}.json`);

  const [selectedValue, setSelectedValue] = useState(
    translations.contact.message.type
  );
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const newTranslations = require(`../translations/${language}.json`);
    setSelectedValue(newTranslations.contact.message.type);
  }, [language]);

  const handleSelect = (type: string) => {
    setSelectedValue(type);
    setIsActive(false);
  };

  const renderSelectedComponent = () => {
    if (selectedValue === translations.contact.message.types[0].title) {
      return (
        <TextArea
          name="Question"
          placeholder={translations.contact.message.types[0].question}
          required
        />
      );
    } else if (selectedValue === translations.contact.message.types[1].title) {
      return (
        <TextArea
          name="Feedback"
          placeholder={translations.contact.message.types[1].question}
          required
        />
      );
    } else if (selectedValue === translations.contact.message.types[2].title) {
      return (
        <TextArea
          name="Complaint"
          placeholder={translations.contact.message.types[2].question}
          required
        />
      );
    } else if (selectedValue === translations.contact.message.types[3].title) {
      return (
        <JobInputContainer>
          <Input
            name="Open job"
            placeholder={translations.contact.message.types[3].question}
            type="text"
            required
          />
          <p>{translations.contact.message.cv}</p>
          <Input name="attachment" type="file" accept="image/*,.pdf" required />
        </JobInputContainer>
      );
    } else {
      return null;
    }
  };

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
          </InfoContainer>
          <MessageContainer>
            <p>{translations.contact.message.title}</p>
            <form
              action="https://formsubmit.co/zulaann22@gmail.com"
              method="POST"
              encType="multipart/form-data"
            >
              <input type="hidden" name="_template" value="table"></input>
              <input
                type="hidden"
                name="_autoresponse"
                value={translations.contact.message.autoResponse}
              ></input>
              <Input
                name="name"
                placeholder={translations.contact.message.name}
                type="text"
                required
              />
              <Input
                name="email"
                placeholder={translations.contact.message.mail}
                type="email"
                required
              />
              <SelectWrapper>
                <HiddenSelect required>
                  <option value="Not chosen">
                    {translations.contact.message.type}
                  </option>
                  {translations.contact.message.types.map((type: any) => (
                    <option value={type.title}>{type.title}</option>
                  ))}
                </HiddenSelect>
                <StyledSelect
                  onClick={() => setIsActive(!isActive)}
                  className={isActive ? "active" : ""}
                >
                  {selectedValue}
                </StyledSelect>
                <OptionsList isVisible={isActive}>
                  {translations.contact.message.types.map((type: any) => (
                    <li
                      key={type.title}
                      className={
                        selectedValue === type.title ? "is-selected" : ""
                      }
                      onClick={() => handleSelect(type.title)}
                    >
                      {type.title}
                    </li>
                  ))}
                </OptionsList>
              </SelectWrapper>
              {renderSelectedComponent()}
              <button type="submit">Submit</button>
            </form>
          </MessageContainer>
        </ContactContainer>
      </BigContainer>
    </PageContainer>
  );
}

export default Contact;
