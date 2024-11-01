import { PageContainer } from "../../styles/main";
import { BigContainer } from "../../styles/HR";
import {
  DescWithImage,
  AdvantageContainer,
  Advantage,
  Text,
  AvatarContainer,
  AvatarTextContainer,
  ButtonContainer,
} from "../../styles/Service";

import { useLanguage } from "../../LanguageContext";

const Automation = () => {
  const { language } = useLanguage();
  const translations = require(`../../translations/${language}.json`);

  const service = translations.service.services[3];

  const handleDownload = () => {
    const fileName = `automation.pdf`;

    const link = document.createElement("a");
    link.href = "/files/sample1.pdf";
    link.download = fileName;

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
  };

  return (
    <PageContainer backgroundImage="/images/service/automation/background.png">
      <BigContainer>
        <h1>{service.title}</h1>
        <DescWithImage>
          <img src="/images/service/automation/shape.png" alt="description" />
          <p>{service.descriptions[0]}</p>
        </DescWithImage>
        <DescWithImage>
          <img src="/images/service/automation/shape.png" alt="description" />
          <p>{service.descriptions[1]}</p>
        </DescWithImage>
        <h1>{service.advantage.title}</h1>
        <AdvantageContainer background="/images/service/automation/advantage.png">
          {service.advantage.pros.map((pro: any, i: number) => (
            <Advantage>
              <Text>
                <pre>{pro}</pre>
              </Text>
            </Advantage>
          ))}
        </AdvantageContainer>
        <AvatarContainer>
          <img src="/images/service/avatar.png" alt="service" />
          <AvatarTextContainer>
            <p>{service.avatarText}</p>
            <ButtonContainer>
              <button type="button" onClick={handleDownload}>
                {translations.service.infoButton}
              </button>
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

export default Automation;
