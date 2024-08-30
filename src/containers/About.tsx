import { PageContainer } from "../styles/main";
import { Intro, IntroContent, IntroImage, IntroText } from "../styles/About";

import { useLanguage } from "../LanguageContext";

function About() {
  const { language } = useLanguage();
  const translations = require(`../translations/${language}.json`);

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
    </PageContainer>
  );
}

export default About;
