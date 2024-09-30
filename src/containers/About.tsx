import { PageContainer } from "../styles/main";
import { Intro, IntroContent, IntroImage, IntroText } from "../styles/About";

import { useLanguage } from "../LanguageContext";

import DumbbellChart from "../components/Dumbbell-chart";

function About() {
  const { language } = useLanguage();
  const translations = require(`../translations/${language}.json`);

  const data = [
    { metric: "Metric 1", low: 2011, high: 2012 },
    { metric: "Metric 2", low: 2011, high: 2024 },
    { metric: "Metric 3", low: 2012, high: 2023 },
    { metric: "Metricccccccccccccccccccc", low: 2015, high: 2016 },
  ];

  return (
    <PageContainer backgroundImage="/images/about/background.png">
      <Intro>
        <h1>{translations.menu.about}</h1>
        <IntroContent>
          <IntroImage src="images/about/intro.png" />
          <IntroText>
            <pre>{translations.about.intro}</pre>
          </IntroText>
        </IntroContent>
      </Intro>
        <DumbbellChart data={data} />
    </PageContainer>
  );
}

export default About;
