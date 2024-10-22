import { PageContainer } from "../../styles/main";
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

import { useLanguage } from "../../LanguageContext";

function Services() {
  const { language } = useLanguage();
  const translations = require(`../../translations/${language}.json`);

  return (
    <PageContainer backgroundImage="/images/service/cellular/background.png">
      <BigContainer>
        <pre>
          <h1>{translations.service.services[0].longTitle}</h1>
        </pre>
        <DescContainer>
          <p>{translations.service.services[0].description}</p>
        </DescContainer>
        {translations.service.services[0].infos.map((info: any, i: number) => (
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
            <p>{translations.service.services[0].avatarText}</p>
            <ButtonContainer>
              <button type="button">{translations.service.infoButton}</button>
              <button type="button">{translations.service.quotationButton}</button>
            </ButtonContainer>
          </AvatarTextContainer>
        </AvatarContainer>
      </BigContainer>
    </PageContainer>
  );
}

export default Services;
