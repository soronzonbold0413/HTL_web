import { useState } from "react";
import { Button, PageContainer } from "../../styles/main";
import { BigContainer } from "../../styles/HR";
import {
  DescContainer,
  CellularContainer,
  TextContainer,
  BlurOverlay,
  InnerContainer,
  AvatarContainer,
  AvatarTextContainer,
  ButtonContainer,
} from "../../styles/Service";
import PopUp from "../../components/PopUp";
import Form from "../../components/Form";

import { useLanguage } from "../../LanguageContext";

interface CellularProps {
  serviceName: string;
  fileUrlMon: string;
  fileUrlEng: string;
  background: string;
}

const Cellular: React.FC<CellularProps> = ({
  serviceName,
  fileUrlMon,
  fileUrlEng,
  background,
}) => {
  const { language } = useLanguage();
  const translations = require(`../../../translations/${language}.json`);

  const [isPopUpOpen, setIsPopUpOpen] = useState(false);

  const openPopUp = () => {
    setIsPopUpOpen(true);
  };
  const closePopUp = () => setIsPopUpOpen(false);

  const service =
    serviceName === "cellular"
      ? translations.service.services[0]
      : serviceName === "construction"
      ? translations.service.services[1]
      : serviceName === "energy"
      ? translations.service.services[2]
      : translations.product.products[3];

  const handleDownload = () => {
    const fileName = `${serviceName}.pdf`;

    const link = document.createElement("a");
    link.href = translations.language === "MN" ? fileUrlMon : fileUrlEng;
    link.download = fileName;

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
  };

  return (
    <PageContainer backgroundImage={background}>
      <BigContainer>
        <pre>
          <h1>{service.longTitle}</h1>
        </pre>
        <DescContainer>
          <p>{service.description}</p>
        </DescContainer>
        {service.infos.map((info: any, i: number) => (
          <CellularContainer>
            <img src={info.image} alt="service" />
            <TextContainer>
              <BlurOverlay />
              <InnerContainer>
                <b>{info.heading}</b>
                <p>{info.text}</p>
              </InnerContainer>
            </TextContainer>
          </CellularContainer>
        ))}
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

export default Cellular;
