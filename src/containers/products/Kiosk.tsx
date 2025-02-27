import { useState } from "react";
import { Button, PageContainer } from "../../styles/main";
import { BigContainer } from "../../styles/HR";
import {
  DescContainer,
  AvatarContainer,
  AvatarTextContainer,
  ButtonContainer,
} from "../../styles/Service";

import { InfoContainer, MapContainer, Application } from "../../styles/Product";

import PopUp from "../../components/PopUp";
import Form from "../../components/Form";

import { useLanguage } from "../../LanguageContext";

const Kiosk = () => {
  const { language } = useLanguage();
  const translations = require(`../../../translations/${language}.json`);

  const product = translations.product.products[0];

  const handleDownload = () => {
    const fileName = `Kiosk.pdf`;

    const link = document.createElement("a");
    link.href = translations.language === "MN" ? "/files/introduction-mon.pdf" : "/files/introduction-eng.pdf";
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
    <PageContainer backgroundImage="/images/product/kiosk/background.png">
      <BigContainer>
        <pre>
          <h1>{product.longTitle}</h1>
        </pre>
        <DescContainer>
          <p>{product.description}</p>
        </DescContainer>
        <InfoContainer>
          <img src="/images/product/kiosk/info.png" alt="info" />
          <p>{product.info}</p>
        </InfoContainer>
        <MapContainer>
          <img src="/images/product/kiosk/map.png" alt="map" />
        </MapContainer>
        <Application src="/images/product/kiosk/app.png" alt="app" />
        <AvatarContainer>
          <img src="/images/service/avatar.png" alt="product" />
          <AvatarTextContainer>
            <p>{product.avatarText}</p>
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
          service={product.title}
        />
      </PopUp>
    </PageContainer>
  );
};

export default Kiosk;
