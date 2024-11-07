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
        <h1>{translations.product.title}</h1>
        <ServiceContainer>
          {translations.product.products.map((product: any, i: number) => (
            <NavLink to={product.url}>
              <Service>
                <img src={product.image} alt="service" />
                <p>{product.title}</p>
              </Service>
            </NavLink>
          ))}
        </ServiceContainer>
      </BigContainer>
    </PageContainer>
  );
}

export default Services;
