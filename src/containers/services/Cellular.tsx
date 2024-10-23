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

interface CellularProps {
  serviceName?: string;
}

const Cellular: React.FC<CellularProps> = ({ serviceName }) => {
  const { language } = useLanguage();
  const translations = require(`../../translations/${language}.json`);

  const service =
    serviceName === "cellular"
      ? translations.service.services[0]
      : serviceName === "construction"
      ? translations.service.services[1]
      : serviceName === "energy"
      ? translations.service.services[2]
      : translations.product.products[3];

  const background =
    serviceName === "cellular"
      ? "/images/service/cellular/background.png"
      : serviceName === "construction"
      ? "/images/service/construction/background.png"
      : serviceName === "energy"
      ? "/images/service/energy/background.png"
      : "/images/product/camera/background.png";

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
              <button type="button">{translations.service.infoButton}</button>
              <button type="button">
                {translations.service.quotationButton}
              </button>
            </ButtonContainer>
          </AvatarTextContainer>
        </AvatarContainer>
      </BigContainer>
    </PageContainer>
  );
};

export default Cellular;
