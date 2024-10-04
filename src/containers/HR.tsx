import { PageContainer } from "../styles/main";
import {
  ProcessContainer,
  Progress,
  StepContainer,
  Step,
  Number,
  TitleContainer,
  Title,
} from "../styles/HR";

import { useLanguage } from "../LanguageContext";

function HR() {
  const { language } = useLanguage();
  const translations = require(`../translations/${language}.json`);

  return (
    <PageContainer backgroundImage="/images/hr/background.png">
      <ProcessContainer>
        <h1>{translations.hr.progress.title}</h1>
        <Progress>
          {translations.hr.progress.steps.map((step: any, i: number) => (
            <StepContainer>
              <Number>{i + 1}</Number>
              <Step>
                <TitleContainer>
                  <img src={step.image} alt="step logo" />
                  <TitleContainer>
                    <Title>{step.title}</Title>
                  </TitleContainer>
                </TitleContainer>
                <p>{step.description}</p>
              </Step>
            </StepContainer>
          ))}
        </Progress>
      </ProcessContainer>
    </PageContainer>
  );
}

export default HR;
