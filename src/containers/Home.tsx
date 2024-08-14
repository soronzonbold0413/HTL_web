import { PageContainer } from "../styles/main";
import { Intro, IntroContent, IntroShape, IntroText } from "../styles/Home";

import { useLanguage } from "../LanguageContext";

function Home() {
  const { language } = useLanguage();
  
  const translations = require(`../translations/${language}.json`);
  return (
    <PageContainer backgroundImage="https://i.ibb.co/mNCm2TM/home-background.png">
      <Intro>
        <IntroContent>
          <IntroText><pre>{translations.mission}</pre></IntroText>
          <IntroText><pre>{translations.vision}</pre></IntroText>
        </IntroContent>
        <IntroShape src="/images/home-shape.png"></IntroShape>
      </Intro>
    </PageContainer>
  );
};

export default Home;
