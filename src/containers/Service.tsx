import { PageContainer } from "../styles/main";
import { BigContainer } from "../styles/HR";
import { ServiceContainer, Service } from "../styles/Service";

import { NavLink } from "react-router-dom";

import { useLanguage } from "../LanguageContext";

function Services() {
  const { language } = useLanguage();
  const translations = require(`../../translations/${language}.json`);

  return (
    <PageContainer backgroundImage="/images/service/background.png">
      <BigContainer>
        <h1>{translations.service.title}</h1>
        <ServiceContainer>
          {translations.service.services.map((service: any, i: number) => (
            <NavLink to={service.url}>
              <Service>
                <img src={service.image} alt="service" />
                <p>{service.title}</p>
              </Service>
            </NavLink>
          ))}
        </ServiceContainer>
      </BigContainer>
    </PageContainer>
  );
}

export default Services;
