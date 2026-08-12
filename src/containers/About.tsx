import { PageContainer, ContainerWithPadding } from "../styles/main";
import {
  Intro,
  IntroContent,
  IntroImage,
  IntroText,
  Legend,
  Start,
  End,
  Continue,
  StatisticsContainer,
  GenerationContainer,
  ImageContainer,
  Generation,
  GenderContainer,
  GenderText,
  BonusContainer,
  Bonus,
  PartnerContainer,
  Scroll,
  ScrollInner,
  PartnerImage,
  ListYear,
} from "../styles/About";
import { BigContainer } from "../styles/HR";

import { useLanguage } from "../LanguageContext";

import { useMediaQuery } from "../useMediaQuery";
import { breakpoints } from "../styles/utils";

import TimelineChart from "../components/TimelineChart";
import TimelineList from "../components/TimelineList";

function About() {
  const { language } = useLanguage();
  const translations = require(`../../translations/${language}.json`);
  const partnerImages = 17;
  const imagePath = "/images/about/partners/";
  const imageBaseName = "partner-logo";
  const imageExtension = ".png";
  const isTablet = useMediaQuery(`(max-width: ${breakpoints.tablet})`);
  const isPhone = useMediaQuery(`(max-width: ${breakpoints.phone})`);

  const data = [
    {
      metric:
        "“Улаанбатар хотын гэр хорооллыг хөгжүүлэх хөрөнгө оруулалтын дэмжих хөтөлбөр- Толгойт дэд төв төсөл ",
      low: 2025,
      high: 2026,
    },
    {
      metric:
        "“УЛААНБААТАР БОЛОН ӨМНӨГОВЬ АЙМГИЙН ХАНБОГД СУМАНД МЕТАЛЛ ХИЙЦЛЭЛИЙН ҮЙЛДВЭР",
      low: 2025,
      high: 2026,
    },
    {
      metric:
        "“Гэр хорооллын ус түгээх байрыг автоматжуулах тоног төхөөрөмж нийлүүлэх, суурилуулах төсөл”-н ажил | Монголын мянганы сорилын сан",
      low: 2023,
      high: 2024,
    },
    {
      metric:
        "“Алслагдмал баг, аялал жуулчлалын бүс дагуу үүрэн холбооны сүлжээ оруулах” төслийн ажил | ЦХХХЯ",
      low: 2020,
      high: 2025,
    },
    {
      metric:
        "Говь-Алтай аймгийн Алтай сум хүртэл шилэн кабель угсралт суурьлуулалтийн ажил | Мэдээлэл Холбоо Сүлжээний Компани",
      low: 2019,
      high: 2020,
    },
    {
      metric:
        "“Хур” (одоогийнхоор “И-Монголиа”) системийн үүрэн холбооны цамхаг угсралт, суурьлуулалтын ажил | Харилцаа Холбоо Мэдээлэл Технологиийн газар",
      low: 2019,
      high: 2021,
    },
    {
      metric: "170 км шилэн кабель суурьлуулалтын ажил | Скай нетворкс",
      low: 2017,
      high: 2018,
    },
    {
      metric:
        "Улаанбаатар, Эрдэнэт хотуудын 200 орчим сум сууринд “Ухаалаг худаг” суурьлуулалтын ажил | УСУГ, Эрдэнэт ус",
      low: 2016,
      high: 2025,
    },
    {
      metric:
        "УБ хот дахь үүрэн холбооны сайтын цахилгаан тасалдсан тохиолдол зөөврийн генератор эрчим хүчээр хангах | Юнител",
      low: 2015,
      high: 2016,
    },
    {
      metric: "Дизель генератор нийлүүлэлтийн ажил / Цагдаагийн ерөнхий газар",
      low: 2015,
      high: 2016,
    },
    {
      metric: "Дөрвөн сумын холбооны барилга угсралтын ажил / ХХМТГ",
      low: 2014,
      high: 2015,
    },
    {
      metric:
        "Үүрэн холбооны дэд бүтэц, тоног төхөөрөмжийн угсралтын ажил | Unitel, G-Mobile, Skytel",
      low: 2012,
      high: 2025,
    },
    {
      metric:
        "Сэргээгдэх эрчим хүчний тоног төхөөрөмж нийлүүлэлт, суурьлуулалтын ажил",
      low: 2011,
      high: 2025,
    },
    { metric: '“Эйч Ти Эл ХХК" үүсгэн байгуулагдсан', low: 2011, high: 2011 },
  ];

  const generations = [
    {
      gen: "• GEN Z /1997-2003/",
      stat: "24%",
    },
    {
      gen: "• MILLENNIALS /1981-1996/",
      stat: "67%",
    },
    {
      gen: "• GEN X /1965-1980/",
      stat: "10%",
    },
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
      <BigContainer>
        <h1>{translations.about.timeline}</h1>
      </BigContainer>
      {isTablet ? <TimelineList data={data} /> : <TimelineChart data={data} />}
      <BigContainer>
        <Legend>
          <ListYear>
            <Start />
            <p>{translations.about.start}</p>
          </ListYear>
          <ListYear>
            <End />
            <p>{translations.about.end}</p>
          </ListYear>
          <ListYear>
            <Continue />
            <p>{translations.about.continue}</p>
          </ListYear>
        </Legend>
      </BigContainer>
      <ContainerWithPadding>
        <StatisticsContainer>
          <img
            src="/images/about/statistics/quotation.png"
            alt="Quotation mark"
          />
          <p>
            <pre>{translations.about.statisticsTitle}</pre>
          </p>
          <GenerationContainer>
            {isPhone || (
              <ImageContainer backgroundImage="/images/about/statistics/generation.png">
                <img
                  src="/images/about/statistics/generation.png"
                  alt="Generation"
                />
              </ImageContainer>
            )}
            <Generation>
              {generations.map((generation: { gen: string; stat: string }) => (
                <p>
                  {generation.gen} - <b>{generation.stat}</b>
                </p>
              ))}
            </Generation>
          </GenerationContainer>
          <GenderContainer backgroundImage="/images/about/statistics/gender-background.png">
            <GenderText>
              <p>{translations.about.gender.female}</p>
              <b>23%</b>
            </GenderText>
            <ImageContainer
              isCentered
              noMargin
              backgroundImage="/images/about/statistics/gender.png"
            >
              <img src="/images/about/statistics/gender.png" alt="Generation" />
            </ImageContainer>
            <GenderText>
              <p>{translations.about.gender.male}</p>
              <b>77%</b>
            </GenderText>
          </GenderContainer>
          <GenerationContainer center>
            <ImageContainer
              noMargin
              backgroundImage="/images/about/statistics/education.png"
            >
              <img
                src="/images/about/statistics/education.png"
                alt="Generation"
              />
            </ImageContainer>
            <pre>{translations.about.education}</pre>
          </GenerationContainer>
          <GenerationContainer center>
            <ImageContainer
              noMargin
              backgroundImage="/images/about/statistics/bonus.png"
            >
              <img src="/images/about/statistics/bonus.png" alt="Generation" />
            </ImageContainer>
            <pre>{translations.about.bonus.title}</pre>
          </GenerationContainer>
          <BonusContainer>
            {translations.about.bonus.bonuses.map(
              (bonus: string, i: number) => (
                <Bonus>
                  <img src="/images/about/statistics/bonus1.png" alt="bonus" />
                  <p>{bonus}</p>
                </Bonus>
              )
            )}
          </BonusContainer>
        </StatisticsContainer>
      </ContainerWithPadding>
      <PartnerContainer>
        <h1>{translations.about.partner}</h1>
        <Scroll className="scroller">
          <ScrollInner className="scroller__inner">
            {Array.from({ length: partnerImages }, (_, index) => {
              const imageNumber = index + 1;
              const imageName = `${imageBaseName}${imageNumber}${imageExtension}`;
              return (
                <PartnerImage
                  key={imageNumber}
                  src={`${imagePath}${imageName}`}
                  alt={`partner${imageNumber}`}
                />
              );
            })}

            {Array.from({ length: partnerImages }, (_, index) => {
              const imageNumber = index + 1;
              const imageName = `${imageBaseName}${imageNumber}${imageExtension}`;

              return (
                <PartnerImage
                  key={imageNumber}
                  src={`${imagePath}${imageName}`}
                  alt={`partner${imageNumber}`}
                />
              );
            })}
          </ScrollInner>
        </Scroll>
      </PartnerContainer>
    </PageContainer>
  );
}

export default About;
