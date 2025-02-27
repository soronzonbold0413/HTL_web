import { useState } from "react";
import { PageContainer } from "../../styles/main";
import { BigContainer } from "../../styles/HR";
import {
  DescContainer,
  AvatarContainer,
  AvatarTextContainer,
  ButtonContainer,
} from "../../styles/Service";
import {
  WashInfo,
  Info,
  Logo,
  InfoImage,
  SlideContainer,
  DesignContainer,
  LayoutHeader,
  LayoutContainer,
  List,
  LayoutDesc,
} from "../../styles/Product";

import PopUp from "../../components/PopUp";
import Form from "../../components/Form";

import { useLanguage } from "../../LanguageContext";

import { Slide } from "react-slideshow-image";

const Wash = () => {
  const { language } = useLanguage();
  const translations = require(`../../../translations/${language}.json`);

  const product = translations.product.products[2];

  const handleDownload = () => {
    const fileName = `WashAndGo.pdf`;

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
    <PageContainer backgroundImage="/images/product/wash/background.png">
      <BigContainer>
        <h1>{product.title}</h1>
        <DescContainer>
          <p>{product.description}</p>
        </DescContainer>
        <WashInfo>
          <Info>
            <p>{product.designs[2].text}</p>
            <InfoImage src={product.designs[2].image} alt="info" />
          </Info>
          <Info>
            <Logo src="/images/product/wash/logo.png" alt="logo" />
            <p>{product.designs[0].text}</p>
            <InfoImage src={product.designs[0].image} alt="info" />
          </Info>
          <Info>
            <p>{product.designs[1].text}</p>
            <InfoImage src={product.designs[1].image} alt="info" />
          </Info>
        </WashInfo>
        <h1>{product.gallery}</h1>
        <SlideContainer>
          <Slide>
            {product.designs.map(
              (design: { title: string; image: string }, index: number) => (
                <DesignContainer>
                  <b>{design.title}</b>
                  <img src={design.image} alt="design" />
                </DesignContainer>
              )
            )}
          </Slide>
        </SlideContainer>
        <LayoutHeader>
          <h1>{product.layout.title}</h1>
          <p>{product.layout.size}</p>
        </LayoutHeader>
        <LayoutContainer>
          <img src="/images/product/wash/layout.png" alt="layout" />
          <List>
            {product.layout.list.map((list: string, index: number) => (
              <p>{list}</p>
            ))}
          </List>
        </LayoutContainer>
        <LayoutDesc>{product.layout.description}</LayoutDesc>
        <AvatarContainer>
          <img src="/images/service/avatar.png" alt="product" />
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

export default Wash;
