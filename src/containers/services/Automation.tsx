import { useState } from "react";
import { Button, PageContainer } from "../../styles/main";
import { BigContainer } from "../../styles/HR";
import {
  DescWithImage,
  DescTextContainer,
  RightDescTextContainer,
  AdvantageContainer,
  Advantage,
  Text,
  AvatarContainer,
  AvatarTextContainer,
  ButtonContainer,
  Border,
} from "../../styles/Service";
import PopUp from "../../components/PopUp";
import Form from "../../components/Form";

import { useLanguage } from "../../LanguageContext";
import { useMediaQuery } from "../../useMediaQuery";
import { breakpoints } from "../../styles/utils";

const Automation = () => {
  const { language } = useLanguage();
  const translations = require(`../../../translations/${language}.json`);
  const isTablet = useMediaQuery(`(max-width: ${breakpoints.tablet})`);

  const service = translations.service.services[3];

  const handleDownload = () => {
    const fileName = `automation.pdf`;

    const link = document.createElement("a");
    link.href =
      translations.language === "MN"
        ? "/files/introduction-mon.pdf"
        : "/files/introduction-eng.pdf";
    link.download = fileName;

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
  };

  const [isPopUpOpen, setIsPopUpOpen] = useState(false);

  const openPopUp = () => {
    setIsPopUpOpen(true);
  };
  const closePopUp = () => setIsPopUpOpen(false);

  return (
    <PageContainer backgroundImage="/images/service/automation/background.png">
      <BigContainer>
        <h1>{service.title}</h1>
        <DescWithImage>
          <img src="/images/service/automation/shape.png" alt="description" />
          <DescTextContainer>
            <p>{service.descriptions[0]}</p>
          </DescTextContainer>
        </DescWithImage>
        <DescWithImage>
          <img src="/images/service/automation/shape.png" alt="description" />
          <RightDescTextContainer>
            <p>{service.descriptions[1]}</p>
          </RightDescTextContainer>
        </DescWithImage>
        <h1>{service.advantage.title}</h1>
        <AdvantageContainer background="/images/service/automation/advantage.png">
          {service.advantage.pros.map((pro: any, i: number) =>
            isTablet ? (
              <Border key={i}>
                <Advantage>
                  <Text>
                    <pre>{pro}</pre>
                  </Text>
                </Advantage>
              </Border>
            ) : (
              <Advantage>
                <Text>
                  <pre>{pro}</pre>
                </Text>
              </Advantage>
            )
          )}
        </AdvantageContainer>
        <AvatarContainer>
          <img src="/images/service/avatar.png" alt="service" />
          <AvatarTextContainer>
            <p>{service.avatarText}</p>
            <ButtonContainer>
              <Button type="button" onClick={handleDownload}>
                {translations.service.infoButton}
              </Button>
              <Button type="button" onClick={() => openPopUp()}>
                {translations.service.quotationButton}
              </Button>
            </ButtonContainer>
          </AvatarTextContainer>
        </AvatarContainer>
      </BigContainer>
      <PopUp isOpen={isPopUpOpen} onClose={closePopUp}>
        <Form
          selected={translations.contact.message.types[3].title}
          service={service.title}
        />
      </PopUp>
    </PageContainer>
  );
};

export default Automation;
