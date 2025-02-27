import { useState, useEffect } from "react";
import {
  MessageContainer,
  Input,
  SelectWrapper,
  StyledSelect,
  OptionsList,
  HiddenSelect,
  TextArea,
  JobInputContainer,
} from "../styles/Contact";
import { Button } from "../styles/main";

import { useLanguage } from "../LanguageContext";

interface FormProps {
  selected?: string;
  job?: string;
  service?: string;
}

function Form({ selected, job, service }: FormProps) {
  const { language } = useLanguage();
  const translations = require(`../../translations/${language}.json`);

  const [selectedValue, setSelectedValue] = useState(
    selected || translations.contact.message.type
  );
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const newTranslations = require(`../../translations/${language}.json`);
    setSelectedValue(selected || newTranslations.contact.message.type);
  }, [language, selected]);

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
            name="Quotation"
            placeholder={translations.contact.message.types[3].question}
            defaultValue={service}
            required
          />
          <TextArea
            name="Quotation detail"
            placeholder={translations.contact.message.types[3].more}
            required
          />
        </JobInputContainer>
      );
    } else if (selectedValue === translations.contact.message.types[4].title) {
      return (
        <JobInputContainer>
          <Input
            name="Open job"
            placeholder={translations.contact.message.types[4].question}
            type="text"
            defaultValue={job}
            required
          />
          <p>{translations.contact.message.types[4].cv}</p>
          <Input name="attachment" type="file" accept="image/*,.pdf" required />
        </JobInputContainer>
      );
    } else {
      return null;
    }
  };

  return (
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
          name="phone"
          placeholder={translations.contact.message.phone}
          type="tel"
          required
        />
        <Input
          name="email"
          placeholder={translations.contact.message.mail}
          type="email"
          required
        />
        {!selected && (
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
                  className={selectedValue === type.title ? "is-selected" : ""}
                  onClick={() => handleSelect(type.title)}
                >
                  {type.title}
                </li>
              ))}
            </OptionsList>
          </SelectWrapper>
        )}
        {renderSelectedComponent()}
        <Button type="submit">Submit</Button>
      </form>
    </MessageContainer>
  );
}

export default Form;
