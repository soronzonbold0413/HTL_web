import { useState } from "react";
import { PageContainer } from "../../styles/main";
import { BigContainer } from "../../styles/HR";
import {
  AvatarContainer,
  AvatarTextContainer,
  ButtonContainer,
} from "../../styles/Service";

import {
  WaterDesc,
  AdvantageContainer,
  Advantage,
  Text,
} from "../../styles/Product";

import PopUp from "../../components/PopUp";
import Form from "../../components/Form";

import { useLanguage } from "../../LanguageContext";

const Water = () => {
  const { language } = useLanguage();
  const translations = require(`../../../translations/${language}.json`);

  const product = translations.product.products[1];

  const handleDownload = () => {
    const fileName = `Water.pdf`;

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
    <PageContainer backgroundImage="/images/product/water/background.png">
      <BigContainer>
        <pre>
          <h1>{product.title}</h1>
        </pre>
        <WaterDesc>
          <img src="/images/product/water/shape.png" />
          <p>{product.description}</p>
        </WaterDesc>
        <AdvantageContainer>
          {product.pros.map((pro: any, i: number) => (
            <Advantage background={pro.image}>
              <Text>
                <pre>{pro.text}</pre>
              </Text>
            </Advantage>
          ))}
        </AdvantageContainer>
        <AvatarContainer>
          <img src="/images/service/avatar.png" alt="service" />
          <AvatarTextContainer>
            <p>{product.avatarText}</p>
            <ButtonContainer>
              <button type="button" onClick={handleDownload}>
                {translations.service.infoButton}
              </button>
              <button type="button" onClick={() => openPopUp()}>
                {translations.service.quotationButton}
              </button>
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

export default Water;
