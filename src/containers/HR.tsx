import { useState } from "react";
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

import PopUp from "../components/PopUp";
import Form from "../components/Form";
import { useLanguage } from "../LanguageContext";

function HR() {
  const { language } = useLanguage();
  const translations = require(`../../translations/${language}.json`);

  const [isPopUpOpen, setIsPopUpOpen] = useState(false);
  const [jobTitle, setJobTitle] = useState("");

  const openPopUp = (title: string) => {
    setJobTitle(title);
    setIsPopUpOpen(true);
  };
  const closePopUp = () => setIsPopUpOpen(false);

  const currentDate = new Date();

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
          {translations.hr.openJobs.jobs.filter(
            (job: any) => currentDate <= new Date(job.date)
          ).length !== 0 ? (
            translations.hr.openJobs.jobs
              .filter((job: any) => currentDate <= new Date(job.date))
              .map((job: any, index: number) => (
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
                      {job.content.requirements.map((requirement: any) => (
                        <li>{requirement}</li>
                      ))}
                    </ul>
                  </Content>
                  <Button margin="10px 0" onClick={() => openPopUp(job.title)}>
                    {translations.hr.openJobs.button}
                  </Button>
                </Job>
              ))
          ) : (
            <EmptyText>{translations.hr.openJobs.empty}</EmptyText>
          )}
        </BackgroundContainer>
      </BigContainer>
      <PopUp isOpen={isPopUpOpen} onClose={closePopUp}>
        <Form
          selected={translations.contact.message.types[4].title}
          job={jobTitle}
        />
      </PopUp>
    </PageContainer>
  );
}

export default HR;
