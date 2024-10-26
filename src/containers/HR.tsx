import { PageContainer, Button } from "../styles/main";
import {
  BigContainer,
  BackgroundContainer,
  StepContainer,
  Step,
  Number,
  TitleContainer,
  Title,
  Job,
  Content,
  EmptyText,
} from "../styles/HR";

import { useLanguage } from "../LanguageContext";

function HR() {
  const { language } = useLanguage();
  const translations = require(`../translations/${language}.json`);

  return (
    <PageContainer backgroundImage="/images/hr/background.png">
      <BigContainer>
        <h1>{translations.hr.progress.title}</h1>
        <BackgroundContainer>
          {translations.hr.progress.steps.map((step: any, i: number) => (
            <StepContainer>
              <Number>{i + 1}</Number>
              <Step>
                <TitleContainer>
                  <img src={step.image} alt="step logo" />
                  <Title>{step.title}</Title>
                </TitleContainer>
                <p>{step.description}</p>
              </Step>
            </StepContainer>
          ))}
        </BackgroundContainer>
      </BigContainer>
      <BigContainer>
        <h1>{translations.hr.openJobs.title}</h1>
        <BackgroundContainer hasEvenSpace>
          {translations.hr.openJobs.jobs.length !== 0 ? (
            translations.hr.openJobs.jobs.map((job: any, i: number) => (
              <Job>
                <Content>
                  <TitleContainer>
                    <img src="/images/hr/open-job.png" alt="open job logo" />
                    <Title>{job.title}</Title>
                  </TitleContainer>
                  <p className="with-border">
                    {translations.hr.openJobs.dutyTitle}
                  </p>
                  <p>{job.content.duty}</p>
                  <p className="with-border">
                    {translations.hr.openJobs.requirementTitle}
                  </p>
                  <ul>
                    {job.content.requirements.map(
                      (requirement: any, i: number) => (
                        <li>{requirement}</li>
                      )
                    )}
                  </ul>
                </Content>
                <Button>{translations.hr.openJobs.button}</Button>
              </Job>
            ))
          ) : (
            <EmptyText>{translations.hr.openJobs.empty}</EmptyText>
          )}
        </BackgroundContainer>
      </BigContainer>
    </PageContainer>
  );
}

export default HR;
